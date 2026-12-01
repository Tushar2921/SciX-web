import { Metadata } from 'next'
import Link from 'next/link'
import { Lock, Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Unauthorized',
  description: 'You do not have permission to access this page.',
}

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100 mx-auto mb-6">
          <Lock className="h-10 w-10 text-red-600" />
        </div>
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">Access Denied</h1>
        <p className="text-secondary-600 mb-8">
          You don&apos;t have permission to access this page. This area is restricted to administrators only.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <Home className="h-4 w-4" />
              Go Home
            </Button>
          </Link>
          <Link href="/portal">
            <Button className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Portal
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}