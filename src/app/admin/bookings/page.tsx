import { AdminLayout } from '@/components/admin/admin-layout'
import { AdminBookingManagement } from '@/components/admin/booking-management'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AdminBookingsPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/unauthorized')
  }

  const userRole = (session.user as any).role

  if (userRole !== 'ADMIN') {
    redirect('/unauthorized')
  }

  return (
    <AdminLayout>
      <AdminBookingManagement />
    </AdminLayout>
  )
}