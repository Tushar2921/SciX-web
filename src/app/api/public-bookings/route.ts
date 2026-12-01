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

    const { serviceType, date, timeSlot, duration, notes, turnstileToken, contactName, contactEmail } = validation.data

    // Verify Turnstile token
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY
    if (turnstileSecret) {
      if (!turnstileToken) {
        return NextResponse.json({ error: 'Please complete the verification.' }, { status: 400 })
      }
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: turnstileSecret, response: turnstileToken }),
      })
      const verifyData = await verifyRes.json()
      if (!verifyData.success) {
        return NextResponse.json({ error: 'Verification failed. Please try again.' }, { status: 400 })
      }
    }

    // Check if time slot is available
    const bookingDate = new Date(date)
    const existingBookings = await prisma.booking.count({
      where: {
        date: {
          gte: new Date(bookingDate.setHours(0, 0, 0, 0)),
          lt: new Date(bookingDate.setHours(23, 59, 59, 999)),
        },
        timeSlot,
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
    })

    const timeSlotConfig = await prisma.timeSlot.findUnique({
      where: { date: new Date(date) },
    })

    const capacity = timeSlotConfig?.capacity || 1
    if (existingBookings >= capacity) {
      return NextResponse.json({ error: 'This time slot is no longer available' }, { status: 409 })
    }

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
        date: new Date(date),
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
