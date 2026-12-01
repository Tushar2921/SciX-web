import { AdminLayout } from '@/components/admin/admin-layout'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)

  // Check if user exists and has admin role
  if (!session?.user) {
    redirect('/unauthorized')
  }

  // Type assertion since Prisma User type may not include 'role' in all contexts
  const userRole = (session.user as any).role

  if (userRole !== 'ADMIN') {
    redirect('/unauthorized')
  }

  return (
    <AdminLayout>
      <AdminDashboard />
    </AdminLayout>
  )
}