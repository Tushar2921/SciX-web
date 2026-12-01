import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { bookingSchema } from '@/lib/validations'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { sendEmail, bookingConfirmationEmail, bookingNotificationEmail } from '@/lib/email'
import { authOptions } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = getClientIp(request)
    const { success, limit, remaining, reset } = await rateLimit(`booking:${ip}`, 5, '15 m')

    if (!success) {
      return NextResponse.json(
        { error: 'Too many booking attempts. Please try again later.' },
        { status: 429, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
      )
    }

    const body = await request.json()
    const validation = bookingSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { serviceType, date, timeSlot, duration, notes, turnstileToken } = validation.data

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

    // Get or create user
    const session = await getServerSession(authOptions)
    let userId: string

    if (session?.user?.id) {
      userId = session.user.id
    } else {
      // For anonymous bookings, we'll create a temporary user or require login
      // For now, require authentication for bookings
      return NextResponse.json({ error: 'Authentication required for booking' }, { status: 401 })
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId,
        serviceType,
        date: new Date(date),
        timeSlot,
        duration,
        notes,
        status: 'PENDING',
      },
      include: { user: true },
    })

    // Send confirmation emails
    const formattedDate = bookingDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

    const userEmail = bookingConfirmationEmail({
      userName: booking.user.name || 'Client',
      serviceType,
      date: formattedDate,
      timeSlot,
      bookingId: booking.id,
    })

    await sendEmail({
      to: booking.user.email,
      ...userEmail,
    })

    // Notify admin
    const adminEmail = bookingNotificationEmail({
      userName: booking.user.name || 'Client',
      userEmail: booking.user.email,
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

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'BOOKING_CREATED',
        resource: 'BOOKING',
        resourceId: booking.id,
        metadata: { serviceType, date, timeSlot },
      },
    })

    return NextResponse.json(
      { booking: { id: booking.id, status: booking.status } },
      { status: 201, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
    )
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const where: any = { userId: session.user.id }
    if (status) where.status = status

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        orderBy: { date: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.booking.count({ where }),
    ])

    return NextResponse.json({
      bookings,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Get bookings error:', error)
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}
