import { PortalLayout } from '@/components/portal/portal-layout'
import { InquiryForm } from '@/components/portal/inquiry-form'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function PortalInquiriesPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login?callbackUrl=/portal/inquiries')
  }

  return (
    <PortalLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900">Submit an Inquiry</h1>
          <p className="text-secondary-600 mt-1">Ask questions, request updates, or share project details</p>
        </div>
        <InquiryForm />
      </div>
    </PortalLayout>
  )
}