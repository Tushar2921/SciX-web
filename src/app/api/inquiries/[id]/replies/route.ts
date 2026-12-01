import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { inquiryReplySchema } from '@/lib/validations'
import { sendEmail, inquiryReplyEmail, escapeHtml } from '@/lib/email'
import { authOptions } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const validation = inquiryReplySchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { message, isInternal } = validation.data

    // Check if inquiry exists
    const inquiry = await prisma.inquiry.findUnique({
      where: { id },
      include: { user: true },
    })

    if (!inquiry) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 })
    }

    // Check permissions - users can only reply to their own inquiries unless admin
    if (session.user.role !== 'ADMIN' && inquiry.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Users cannot create internal replies
    if (session.user.role !== 'ADMIN' && isInternal) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Create reply
    const reply = await prisma.inquiryReply.create({
      data: {
        inquiryId: id,
        userId: session.user.id,
        message,
        isInternal: session.user.role === 'ADMIN' ? isInternal : false,
      },
      include: { user: { select: { id: true, name: true, email: true, image: true } } },
    })

    // Update inquiry status if admin replies
    if (session.user.role === 'ADMIN' && inquiry.status === 'SUBMITTED') {
      await prisma.inquiry.update({
        where: { id },
        data: { status: 'IN_REVIEW' },
      })
    }

    // Send email notification to the other party
    if (session.user.role === 'ADMIN') {
      // Admin replied - notify user
      const email = inquiryReplyEmail({
        userName: inquiry.contactName || inquiry.user.name || 'Client',
        subject: inquiry.subject,
        replyMessage: message,
        inquiryId: id,
      })

      await sendEmail({
        to: inquiry.contactEmail || inquiry.user.email,
        ...email,
      })
    } else {
      // User replied - notify admin
      await sendEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL || 'scixsolutions@gmail.com',
        subject: `Client Reply: ${inquiry.subject}`,
        html: `
          <p>Client <strong>${escapeHtml(inquiry.contactName || inquiry.user.name || 'Unknown')}</strong> (${escapeHtml(inquiry.contactEmail || inquiry.user.email)}) replied to inquiry <strong>${escapeHtml(inquiry.subject)}</strong> (${escapeHtml(id)}):</p>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        `,
      })
    }

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: 'INQUIRY_REPLY_CREATED',
        resource: 'INQUIRY_REPLY',
        resourceId: reply.id,
        metadata: { inquiryId: id, isInternal },
      },
    })

    return NextResponse.json({ reply }, { status: 201 })
  } catch (error) {
    console.error('Create reply error:', error)
    return NextResponse.json({ error: 'Failed to create reply' }, { status: 500 })
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const inquiry = await prisma.inquiry.findUnique({
      where: { id },
      include: { user: { select: { id: true } } },
    })

    if (!inquiry) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 })
    }

    // Check permissions
    if (session.user.role !== 'ADMIN' && inquiry.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const replies = await prisma.inquiryReply.findMany({
      where: { inquiryId: id },
      orderBy: { createdAt: 'asc' },
      include: { user: { select: { id: true, name: true, email: true, image: true } } },
    })

    // Filter out internal replies for non-admin users
    const filteredReplies = session.user.role === 'ADMIN'
      ? replies
      : replies.filter((r) => !r.isInternal)

    return NextResponse.json({ replies: filteredReplies })
  } catch (error) {
    console.error('Get replies error:', error)
    return NextResponse.json({ error: 'Failed to fetch replies' }, { status: 500 })
  }
}
