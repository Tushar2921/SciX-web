import { PortalLayout } from '@/components/portal/portal-layout'
import { InquiryForm } from '@/components/portal/inquiry-form'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function NewInquiryPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login?callbackUrl=/portal/inquiries/new')
  }

  return (
    <PortalLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900">New Inquiry</h1>
          <p className="text-secondary-600 mt-1">Submit a new inquiry, project update, or request</p>
        </div>
        <InquiryForm />
      </div>
    </PortalLayout>
  )
}