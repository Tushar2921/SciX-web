import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { updateInquiryStatusSchema } from '@/lib/validations'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const exportCsv = searchParams.get('export') === 'csv'

    const where: any = {}
    if (status) where.status = status
    if (type) where.type = type
    if (search) {
      where.OR = [
        { contactName: { contains: search, mode: 'insensitive' } },
        { contactEmail: { contains: search, mode: 'insensitive' } },
        { user: { name: { contains: search, mode: 'insensitive' } } },
        { user: { email: { contains: search, mode: 'insensitive' } } },
        { subject: { contains: search, mode: 'insensitive' } },
        { id: { contains: search, mode: 'insensitive' } },
      ]
    }

    const [inquiries, total] = await Promise.all([
      prisma.inquiry.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: exportCsv ? 0 : (page - 1) * limit,
        take: exportCsv ? undefined : limit,
        include: {
          user: { select: { id: true, name: true, email: true } },
          replies: {
            orderBy: { createdAt: 'desc' },
            take: 1,
            include: { user: { select: { id: true, name: true, email: true } } },
          },
        },
      }),
      prisma.inquiry.count({ where }),
    ])

    if (exportCsv) {
      const headers = ['ID', 'Client Name', 'Client Email', 'Type', 'Subject', 'Status', 'Priority', 'Assigned To', 'Created At', 'Last Reply']
      const rows = inquiries.map((i) => [
        i.id,
        i.user.name || '',
        i.user.email,
        i.type,
        i.subject,
        i.status,
        i.priority.toString(),
        i.assignedTo || '',
        i.createdAt.toISOString(),
        i.replies[0]?.createdAt.toISOString() || '',
      ])
      const csv = [headers, ...rows].map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n')

      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="inquiries-${new Date().toISOString().split('T')[0]}.csv"`,
        },
      })
    }

    return NextResponse.json({
      inquiries,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Admin get inquiries error:', error)
    return NextResponse.json({ error: 'Failed to fetch inquiries' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validation = updateInquiryStatusSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { id, status, assignedTo, priority } = validation.data

    const inquiry = await prisma.inquiry.update({
      where: { id },
      data: { status, assignedTo, priority },
      include: { user: true },
    })

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: 'INQUIRY_STATUS_UPDATED',
        resource: 'INQUIRY',
        resourceId: id,
        metadata: { status, assignedTo, priority },
      },
    })

    return NextResponse.json({ inquiry })
  } catch (error) {
    console.error('Admin update inquiry error:', error)
    return NextResponse.json({ error: 'Failed to update inquiry' }, { status: 500 })
  }
}
