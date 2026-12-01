'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Calendar, Clock, ChevronRight, Loader2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate, formatTime } from '@/lib/utils'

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

interface Pagination {
  page: number
  limit: number
  total: number
  pages: number
}

export function BookingList() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 10, total: 0, pages: 0 })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')

  const fetchBookings = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      })
      if (statusFilter) params.append('status', statusFilter)

      const res = await fetch(`/api/bookings?${params}`)
      if (res.ok) {
        const data = await res.json()
        setBookings(data.bookings)
        setPagination(data.pagination)
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [pagination.page, statusFilter])

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'success' | 'warning' | 'destructive' | 'secondary'> = {
      PENDING: 'warning',
      CONFIRMED: 'success',
      CANCELLED: 'destructive',
      COMPLETED: 'default',
    }
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>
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

  if (loading && bookings.length === 0) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-secondary-200 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-secondary-200 rounded w-1/3" />
                  <div className="h-3 bg-secondary-200 rounded w-1/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">My Bookings</h1>
          <p className="text-secondary-600 mt-1">View and manage your consultation bookings</p>
        </div>
        <Link href="/book-demo">
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Book New Consultation
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {['', 'PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'].map((status) => (
          <Button
            key={status}
            variant={statusFilter === status ? 'default' : 'outline'}
            size="sm"
            onClick={() => {
              setStatusFilter(status)
              setPagination((p) => ({ ...p, page: 1 }))
            }}
          >
            {status || 'All'}
          </Button>
        ))}
      </div>

      {/* Bookings List */}
      {bookings.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Calendar className="h-12 w-12 text-secondary-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-secondary-900 mb-2">No bookings found</h3>
            <p className="text-secondary-500 mb-4">
              {statusFilter ? 'No bookings with this status.' : 'You haven\'t booked any consultations yet.'}
            </p>
            <Link href="/book-demo">
              <Button>Book Your First Consultation</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-3 bg-primary-100 rounded-xl">
                      <Calendar className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary-900">
                        {serviceLabels[booking.serviceType] || booking.serviceType}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-secondary-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(booking.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {formatTime(booking.timeSlot)} ({booking.duration} min)
                        </span>
                        {booking.notes && (
                          <span className="flex items-center gap-1 text-primary-600">
                            <ChevronRight className="h-3.5 w-3.5" />
                            Notes included
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="flex items-center gap-2">
                      {getStatusBadge(booking.status)}
                    </div>
                    <Link
                      href={`/portal/bookings/${booking.id}`}
                      className="text-sm text-primary-600 hover:underline font-medium"
                    >
                      View Details
                      <ChevronRight className="h-4 w-4 inline ml-1" />
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
                disabled={pagination.page === 1}
              >
                Previous
              </Button>
              <span className="text-sm text-secondary-600">
                Page {pagination.page} of {pagination.pages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
                disabled={pagination.page === pagination.pages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}