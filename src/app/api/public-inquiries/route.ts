import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { publicInquirySchema } from '@/lib/validations'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { sendEmail, inquiryConfirmationEmail, inquiryNotificationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    // Rate limiting - stricter for public endpoint
    const ip = getClientIp(request)
    const { success, limit, remaining, reset } = await rateLimit(`public-inquiry:${ip}`, 3, '15 m')

    if (!success) {
      return NextResponse.json(
        { error: 'Too many inquiry attempts. Please try again later.' },
        { status: 429, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
      )
    }

    const body = await request.json()
    const validation = publicInquirySchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { type, subject, message, turnstileToken, contactName, contactEmail } = validation.data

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

    // For public inquiries, we create or find a user by email
    // In a real app, you might want to collect email in the form
    let publicUser = await prisma.user.findUnique({
      where: { email: 'public-inquiries@scixsolutions.com' }
    })

    if (!publicUser) {
      publicUser = await prisma.user.create({
        data: {
          email: 'public-inquiries@scixsolutions.com',
          name: 'Public Inquiry',
          role: 'USER',
        }
      })
    }

    // Create inquiry
    const inquiry = await prisma.inquiry.create({
      data: {
        userId: publicUser.id,
        type,
        subject,
        message,
        contactName,
        contactEmail,
        status: 'SUBMITTED',
        priority: 1,
      },
      include: { user: true },
    })

    // Send notification emails (to admin only for public inquiries)
    const adminEmail = inquiryNotificationEmail({
      userName: contactName,
      userEmail: contactEmail,
      type,
      subject,
      message,
      inquiryId: inquiry.id,
    })

    await sendEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL || 'scixsolutions@gmail.com',
      ...adminEmail,
    })

    const clientEmail = inquiryConfirmationEmail({
      userName: contactName,
      subject,
      inquiryId: inquiry.id,
    })
    await sendEmail({ to: contactEmail, ...clientEmail })

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: publicUser.id,
        action: 'PUBLIC_INQUIRY_CREATED',
        resource: 'INQUIRY',
        resourceId: inquiry.id,
        metadata: { type, subject, public: true },
      },
    })

    return NextResponse.json(
      { inquiry: { id: inquiry.id, status: inquiry.status } },
      { status: 201, headers: { 'X-RateLimit-Limit': limit.toString(), 'X-RateLimit-Remaining': remaining.toString(), 'X-RateLimit-Reset': reset.toString() } }
    )
  } catch (error) {
    console.error('Public inquiry error:', error)
    return NextResponse.json({ error: 'Failed to create inquiry' }, { status: 500 })
  }
}
