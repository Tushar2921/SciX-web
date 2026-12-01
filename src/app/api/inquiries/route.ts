import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { inquirySchema, updateInquiryStatusSchema } from '@/lib/validations'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { sendEmail, inquiryConfirmationEmail, inquiryNotificationEmail } from '@/lib/email'
import { authOptions } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = getClientIp(request)
    const { success, limit, remaining, reset } = await rateLimit(`inquiry:${ip}`, 5, '15 m')

    if (!success) {
      return NextResponse.json(
        { error: 'Too many inquiry attempts. Please try again later.' },
        { status: 429, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
      )
    }

    const body = await request.json()
    const validation = inquirySchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { type, subject, message, turnstileToken } = validation.data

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

    // Get user (require auth for inquiries)
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    // Create inquiry
    const inquiry = await prisma.inquiry.create({
      data: {
        userId: session.user.id,
        type,
        subject,
        message,
        status: 'SUBMITTED',
        priority: 1,
      },
      include: { user: true },
    })

    // Send confirmation email to user
    const userEmail = inquiryConfirmationEmail({
      userName: inquiry.user.name || 'Client',
      subject,
      inquiryId: inquiry.id,
    })

    await sendEmail({
      to: inquiry.user.email,
      ...userEmail,
    })

    // Notify admin
    const adminEmail = inquiryNotificationEmail({
      userName: inquiry.user.name || 'Client',
      userEmail: inquiry.user.email,
      type,
      subject,
      message,
      inquiryId: inquiry.id,
    })

    await sendEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL || 'scixsolutions@gmail.com',
      ...adminEmail,
    })

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: 'INQUIRY_CREATED',
        resource: 'INQUIRY',
        resourceId: inquiry.id,
        metadata: { type, subject },
      },
    })

    return NextResponse.json(
      { inquiry: { id: inquiry.id, status: inquiry.status } },
      { status: 201, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
    )
  } catch (error) {
    console.error('Inquiry error:', error)
    return NextResponse.json({ error: 'Failed to create inquiry' }, { status: 500 })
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
    const type = searchParams.get('type')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const where: any = { userId: session.user.id }
    if (status) where.status = status
    if (type) where.type = type

    const [inquiries, total] = await Promise.all([
      prisma.inquiry.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          replies: {
            orderBy: { createdAt: 'asc' },
            include: { user: { select: { id: true, name: true, email: true, image: true } } },
          },
        },
      }),
      prisma.inquiry.count({ where }),
    ])

    return NextResponse.json({
      inquiries,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Get inquiries error:', error)
    return NextResponse.json({ error: 'Failed to fetch inquiries' }, { status: 500 })
  }
}
