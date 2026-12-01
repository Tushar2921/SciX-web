import { PortalLayout } from '@/components/portal/portal-layout'
import { BookingList } from '@/components/portal/booking-list'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function PortalBookingsPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login?callbackUrl=/portal/bookings')
  }

  return (
    <PortalLayout>
      <BookingList />
    </PortalLayout>
  )
}