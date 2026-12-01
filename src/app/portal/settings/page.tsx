import { PortalLayout } from '@/components/portal/portal-layout'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { PortalSettings } from '@/components/portal/settings'

export default async function PortalSettingsPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login?callbackUrl=/portal/settings')
  }

  return (
    <PortalLayout>
      <PortalSettings />
    </PortalLayout>
  )
}