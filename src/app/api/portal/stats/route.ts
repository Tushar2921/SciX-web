import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalInquiries,
      submittedInquiries,
      inReviewInquiries,
      completedInquiries,
    ] = await Promise.all([
      prisma.booking.count({ where: { userId: session.user.id } }),
      prisma.booking.count({ where: { userId: session.user.id, status: 'PENDING' } }),
      prisma.booking.count({ where: { userId: session.user.id, status: 'CONFIRMED' } }),
      prisma.inquiry.count({ where: { userId: session.user.id } }),
      prisma.inquiry.count({ where: { userId: session.user.id, status: 'SUBMITTED' } }),
      prisma.inquiry.count({ where: { userId: session.user.id, status: 'IN_REVIEW' } }),
      prisma.inquiry.count({ where: { userId: session.user.id, status: 'COMPLETED' } }),
    ])

    return NextResponse.json({
      bookings: { total: totalBookings, pending: pendingBookings, confirmed: confirmedBookings },
      inquiries: { total: totalInquiries, submitted: submittedInquiries, inReview: inReviewInquiries, completed: completedInquiries },
    })
  } catch (error) {
    console.error('Portal stats error:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}