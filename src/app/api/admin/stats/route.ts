import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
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
      totalUsers,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: 'PENDING' } }),
      prisma.booking.count({ where: { status: 'CONFIRMED' } }),
      prisma.inquiry.count(),
      prisma.inquiry.count({ where: { status: 'SUBMITTED' } }),
      prisma.inquiry.count({ where: { status: 'IN_REVIEW' } }),
      prisma.inquiry.count({ where: { status: 'COMPLETED' } }),
      prisma.user.count(),
    ])

    // Recent activity
    const recentBookings = await prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } } },
    })

    const recentInquiries = await prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } } },
    })

    return NextResponse.json({
      stats: {
        bookings: { total: totalBookings, pending: pendingBookings, confirmed: confirmedBookings },
        inquiries: { total: totalInquiries, submitted: submittedInquiries, inReview: inReviewInquiries, completed: completedInquiries },
        users: totalUsers,
      },
      recentActivity: {
        bookings: recentBookings,
        inquiries: recentInquiries,
      },
    })
  } catch (error) {
    console.error('Admin stats error:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}