import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { bookingStatusUpdateEmail, sendEmail } from '@/lib/email'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const serviceType = searchParams.get('serviceType')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const exportCsv = searchParams.get('export') === 'csv'

    const where: any = {}
    if (status) where.status = status
    if (serviceType) where.serviceType = serviceType
    if (search) {
      where.OR = [
        { contactName: { contains: search, mode: 'insensitive' } },
        { contactEmail: { contains: search, mode: 'insensitive' } },
        { user: { name: { contains: search, mode: 'insensitive' } } },
        { user: { email: { contains: search, mode: 'insensitive' } } },
        { id: { contains: search, mode: 'insensitive' } },
      ]
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: exportCsv ? 0 : (page - 1) * limit,
        take: exportCsv ? undefined : limit,
        include: { user: { select: { id: true, name: true, email: true } } },
      }),
      prisma.booking.count({ where }),
    ])

    if (exportCsv) {
      const headers = ['ID', 'Client Name', 'Client Email', 'Service Type', 'Date', 'Time Slot', 'Duration (min)', 'Status', 'Notes', 'Created At']
      const rows = bookings.map((b) => [
        b.id,
        b.user.name || '',
        b.user.email,
        b.serviceType,
        b.date.toISOString().split('T')[0],
        b.timeSlot,
        b.duration.toString(),
        b.status,
        b.notes || '',
        b.createdAt.toISOString(),
      ])
      const csv = [headers, ...rows].map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n')

      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="bookings-${new Date().toISOString().split('T')[0]}.csv"`,
        },
      })
    }

    return NextResponse.json({
      bookings,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Admin get bookings error:', error)
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, status } = body

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const validStatuses = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    const previousBooking = await prisma.booking.findUnique({ where: { id } })
    if (!previousBooking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
    }

    const booking = await prisma.booking.update({
      where: { id },
      data: { status },
      include: { user: true },
    })

    let notificationSent: boolean | null = null
    if (
      previousBooking.status !== status &&
      (status === 'CONFIRMED' || status === 'CANCELLED')
    ) {
      const recipient = booking.contactEmail || booking.user.email
      const statusEmail = bookingStatusUpdateEmail({
        userName: booking.contactName || booking.user.name || 'Client',
        serviceType: booking.serviceType,
        date: booking.date.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          timeZone: 'UTC',
        }),
        timeSlot: booking.timeSlot,
        bookingId: booking.id,
        status,
      })
      const emailResult = await sendEmail({ to: recipient, ...statusEmail })
      notificationSent = emailResult.success
    }

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: 'BOOKING_STATUS_UPDATED',
        resource: 'BOOKING',
        resourceId: id,
        metadata: { status },
      },
    })

    return NextResponse.json({ booking, notificationSent })
  } catch (error) {
    console.error('Admin update booking error:', error)
    return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 })
  }
}
