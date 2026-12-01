import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { timeSlotSchema } from '@/lib/validations'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('start')
    const endDate = searchParams.get('end')

    if (!startDate || !endDate) {
      return NextResponse.json({ error: 'Start and end dates required' }, { status: 400 })
    }

    const slots = await prisma.timeSlot.findMany({
      where: {
        date: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
        isActive: true,
      },
      orderBy: { date: 'asc' },
    })

    // Calculate availability for each slot
    const slotsWithAvailability = await Promise.all(
      slots.map(async (slot) => {
        const booked = await prisma.booking.count({
          where: {
            date: slot.date,
            timeSlot: slot.startTime,
            status: { in: ['PENDING', 'CONFIRMED'] },
          },
        })
        return {
          ...slot,
          available: slot.capacity - booked > 0,
          remaining: Math.max(0, slot.capacity - booked),
        }
      })
    )

    return NextResponse.json({ slots: slotsWithAvailability })
  } catch (error) {
    console.error('Get time slots error:', error)
    return NextResponse.json({ error: 'Failed to fetch time slots' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validation = timeSlotSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { date, startTime, endTime, capacity } = validation.data

    const slot = await prisma.timeSlot.upsert({
      where: { date: new Date(date) },
      update: { startTime, endTime, capacity, isActive: true },
      create: { date: new Date(date), startTime, endTime, capacity, isActive: true },
    })

    return NextResponse.json({ slot }, { status: 201 })
  } catch (error) {
    console.error('Create time slot error:', error)
    return NextResponse.json({ error: 'Failed to create time slot' }, { status: 500 })
  }
}