'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Calendar, Clock, Loader2, Mail, Shield, AlertCircle, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { formatDate, formatTime } from '@/lib/utils'
import toast from 'react-hot-toast'

interface Booking {
  id: string
  serviceType: string
  date: string
  timeSlot: string
  duration: number
  status: string
  notes: string | null
  createdAt: string
}

export default function BookingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const bookingId = params.id as string
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBooking()
  }, [bookingId])

  const fetchBooking = async () => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`)
      if (res.ok) {
        const data = await res.json()
        setBooking(data.booking)
      } else if (res.status === 404) {
        toast.error('Booking not found')
        router.push('/portal/bookings')
      } else {
        toast.error('Failed to load booking')
        router.push('/portal/bookings')
      }
    } catch (error) {
      toast.error('Failed to load booking')
      router.push('/portal/bookings')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'success' | 'warning' | 'destructive' | 'secondary'> = {
      PENDING: 'warning',
      CONFIRMED: 'success',
      CANCELLED: 'destructive',
      COMPLETED: 'default',
    }
    const icons: Record<string, React.ReactNode> = {
      PENDING: <Clock className="h-3 w-3" />,
      CONFIRMED: <CheckCircle className="h-3 w-3" />,
      CANCELLED: <XCircle className="h-3 w-3" />,
      COMPLETED: <CheckCircle className="h-3 w-3" />,
    }
    return (
      <Badge variant={variants[status] || 'default'} className="gap-1">
        {icons[status]}
        {status}
      </Badge>
    )
  }

  const getStatusIcon = (status: string) => {
    const icons: Record<string, React.ReactNode> = {
      PENDING: <Clock className="h-8 w-8 text-yellow-500" />,
      CONFIRMED: <CheckCircle className="h-8 w-8 text-green-500" />,
      CANCELLED: <XCircle className="h-8 w-8 text-red-500" />,
      COMPLETED: <CheckCircle className="h-8 w-8 text-secondary-500" />,
    }
    return icons[status] || <Calendar className="h-8 w-8 text-secondary-500" />
  }

  const serviceLabels: Record<string, string> = {
    EXPERIMENTAL_DESIGN: 'Experimental Design & Protocol Setup',
    MOLECULAR_BIOLOGY: 'Molecular Biology & Genetics Assays',
    SEQUENCING_ANALYSIS: 'Sequencing Coordination & Analysis',
    BIOINFORMATICS: 'Bioinformatics & Pipelines',
    ACADEMIC_RESEARCH: 'Academic Research & Dissertation Support',
    SCIENTIFIC_WRITING: 'Scientific Writing & Publication',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Assay Optimization',
    GRANT_STRUCTURING: 'Grant Technical Structuring',
  }

  const statusDescriptions: Record<string, string> = {
    PENDING: 'Your booking request has been received and is awaiting confirmation.',
    CONFIRMED: 'Your booking is confirmed. You will receive a calendar invite and meeting link.',
    CANCELLED: 'This booking has been cancelled.',
    COMPLETED: 'This consultation has been completed.',
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    )
  }

  if (!booking) return null

  return (
    <div className="min-h-screen pt-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/portal/bookings"
          className="inline-flex items-center gap-2 text-sm text-secondary-600 hover:text-secondary-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Bookings
        </Link>

        <div className="space-y-6">
          {/* Booking Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                    {getStatusIcon(booking.status)}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-secondary-900">
                      {serviceLabels[booking.serviceType] || booking.serviceType}
                    </h1>
                    <div className="flex items-center gap-3 mt-2">
                      {getStatusBadge(booking.status)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                <p className="text-secondary-700">{statusDescriptions[booking.status] || ''}</p>
              </div>
            </CardContent>
          </Card>

          {/* Booking Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Date & Time</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Date</p>
                    <p className="font-medium text-secondary-900">{formatDate(booking.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Time</p>
                    <p className="font-medium text-secondary-900">
                      {formatTime(booking.timeSlot)} ({booking.duration} minutes)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Booking ID</p>
                    <p className="font-mono text-sm text-secondary-900">{booking.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Booked On</p>
                    <p className="font-medium text-secondary-900">{formatDate(booking.createdAt)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Service Details</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-700">{serviceLabels[booking.serviceType] || booking.serviceType}</p>
                {booking.notes && (
                  <div className="mt-4 p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                    <p className="text-sm text-secondary-500 mb-1">Your Notes</p>
                    <p className="whitespace-pre-wrap text-secondary-900">{booking.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Next Steps */}
          <Card className="border-primary-200 bg-primary-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary-600" />
                What Happens Next
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {booking.status === 'PENDING' && (
                  <>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Our team will review your booking request within 24 hours.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span>You will receive a confirmation email once approved.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <Mail className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span>A calendar invite with virtual meeting link will be sent.</span>
                    </li>
                  </>
                )}
                {booking.status === 'CONFIRMED' && (
                  <>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Your booking is confirmed. Check your email for the calendar invite.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <Mail className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span>Virtual meeting link will be sent 24 hours before the session.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <Shield className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span>Mutual NDA available upon request before the consultation.</span>
                    </li>
                  </>
                )}
                {booking.status === 'CANCELLED' && (
                  <>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>This booking has been cancelled.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <ArrowLeft className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span>You can book a new consultation at any time.</span>
                    </li>
                  </>
                )}
                {booking.status === 'COMPLETED' && (
                  <>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Thank you for your consultation with SciX Solutions.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <Mail className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span>Follow-up materials and next steps will be emailed to you.</span>
                    </li>
                    <li className="flex items-start gap-3 text-secondary-700">
                      <ArrowLeft className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span>Submit an inquiry if you have follow-up questions.</span>
                    </li>
                  </>
                )}
              </ul>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/portal/bookings">
              <Button variant="outline" className="w-full sm:w-auto">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Bookings
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="w-full sm:w-auto">
                <Mail className="h-4 w-4 mr-2" />
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}