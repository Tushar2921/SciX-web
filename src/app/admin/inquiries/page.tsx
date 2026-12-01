import { AdminLayout } from '@/components/admin/admin-layout'
import { AdminInquiryManagement } from '@/components/admin/inquiry-management'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AdminInquiriesPage() {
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
      <AdminInquiryManagement />
    </AdminLayout>
  )
}