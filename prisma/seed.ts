import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  const adminEmail = process.env.INITIAL_ADMIN_EMAIL
  const adminPassword = process.env.INITIAL_ADMIN_PASSWORD
  if (!adminEmail || !adminPassword || adminPassword.length < 16) {
    throw new Error('Set INITIAL_ADMIN_EMAIL and a unique INITIAL_ADMIN_PASSWORD with at least 16 characters before seeding.')
  }

  const adminPasswordHash = await bcrypt.hash(adminPassword, 12)

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: 'SciX Admin',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  console.log('✅ Admin user created:', admin.email)

  // Create default settings
  await prisma.settings.upsert({
    where: { id: 'global' },
    update: {},
    create: {
      id: 'global',
      siteName: 'SciX Solutions',
      siteTagline: 'Precision EveryTime',
      contactEmail: 'scixsolutions@gmail.com',
      demoBookingEnabled: true,
      maxBookingDaysAhead: 60,
      minBookingNoticeHours: 24,
      rateLimitRequests: 10,
      rateLimitWindowMs: 900000,
      emailFrom: 'noreply@scixsolutions.com',
    },
  })

  console.log('✅ Default settings created')

  // Create sample time slots for the next 30 days
  const today = new Date()
  for (let i = 1; i <= 30; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    date.setHours(0, 0, 0, 0)

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue

    await prisma.timeSlot.upsert({
      where: { date },
      update: {},
      create: {
        date,
        startTime: '09:00',
        endTime: '17:00',
        capacity: 2,
        isActive: true,
      },
    })
  }

  console.log('✅ Sample time slots created for 30 days')

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
