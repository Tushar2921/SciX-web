import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { publicBookingSchema } from '@/lib/validations'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { sendEmail, bookingConfirmationEmail, bookingNotificationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    // Rate limiting - stricter for public endpoint
    const ip = getClientIp(request)
    const { success, limit, remaining, reset } = await rateLimit(`public-booking:${ip}`, 3, '15 m')

    if (!success) {
      return NextResponse.json(
        { error: 'Too many booking attempts. Please try again later.' },
        { status: 429, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
      )
    }

    const body = await request.json()
    const validation = publicBookingSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { serviceType, date, notes, contactName, contactEmail } = validation.data
    const timeSlot = 'To be arranged'
    const duration = 60
    const bookingDate = new Date(`${date}T12:00:00.000Z`)

    // Public bookings are stored under a shared system user; contact details live on the booking.
    let publicUser = await prisma.user.findUnique({
      where: { email: 'public-bookings@scixsolutions.com' }
    })

    if (!publicUser) {
      publicUser = await prisma.user.create({
        data: {
          email: 'public-bookings@scixsolutions.com',
          name: 'Public Booking',
          role: 'USER',
        }
      })
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: publicUser.id,
        serviceType,
        date: bookingDate,
        timeSlot,
        duration,
        notes,
        contactName,
        contactEmail,
        status: 'PENDING',
      },
      include: { user: true },
    })

    // Send notification emails (to admin only for public bookings)
    const formattedDate = bookingDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    })

    const adminEmail = bookingNotificationEmail({
      userName: contactName,
      userEmail: contactEmail,
      serviceType,
      date: formattedDate,
      timeSlot,
      bookingId: booking.id,
      notes,
    })

    await sendEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL || 'scixsolutions@gmail.com',
      ...adminEmail,
    })

    const clientEmail = bookingConfirmationEmail({
      userName: contactName,
      serviceType,
      date: formattedDate,
      timeSlot,
      bookingId: booking.id,
    })
    await sendEmail({ to: contactEmail, ...clientEmail })

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: publicUser.id,
        action: 'PUBLIC_BOOKING_CREATED',
        resource: 'BOOKING',
        resourceId: booking.id,
        metadata: { serviceType, date, timeSlot, public: true },
      },
    })

    return NextResponse.json(
      { booking: { id: booking.id, status: booking.status } },
      { status: 201, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
    )
  } catch (error) {
    console.error('Public booking error:', error)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}
