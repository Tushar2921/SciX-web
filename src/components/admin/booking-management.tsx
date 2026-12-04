'use client'

import { useEffect, useState } from 'react'
import { Search, Filter, Download, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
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
  contactName?: string | null
  contactEmail?: string | null
  user: { id: string; name: string | null; email: string }
}

interface Pagination {
  page: number
  limit: number
  total: number
  pages: number
}

const ALL_FILTER_VALUE = 'ALL'
const statusOptions = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED']
const serviceOptions = ['EXPERIMENTAL_DESIGN', 'MOLECULAR_BIOLOGY', 'SEQUENCING_ANALYSIS', 'BIOINFORMATICS', 'ACADEMIC_RESEARCH', 'SCIENTIFIC_WRITING', 'DIAGNOSTIC_OPTIMIZATION', 'GRANT_STRUCTURING']

export function AdminBookingManagement() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 20, total: 0, pages: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [serviceFilter, setServiceFilter] = useState('')
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchBookings = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      })
      if (search) params.append('search', search)
      if (statusFilter) params.append('status', statusFilter)
      if (serviceFilter) params.append('serviceType', serviceFilter)

      const res = await fetch(`/api/admin/bookings?${params}`)
      if (res.ok) {
        const data = await res.json()
        setBookings(data.bookings)
        setPagination(data.pagination)
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
      toast.error('Failed to load bookings')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [pagination.page, search, statusFilter, serviceFilter])

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    setUpdatingId(bookingId)
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: bookingId, status: newStatus }),
      })

      if (res.ok) {
        const result = await res.json()
        if (result.notificationSent === true) {
          toast.success('Booking status updated and email notification sent')
        } else if (result.notificationSent === false) {
          toast.error('Booking status updated, but the email notification failed')
        } else {
          toast.success('Booking status updated')
        }
        fetchBookings()
      } else {
        toast.error('Failed to update status')
      }
    } catch (error) {
      toast.error('Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleExport = () => {
    window.open('/api/admin/bookings?export=csv', '_blank')
  }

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
    EXPERIMENTAL_DESIGN: 'Experimental Design',
    MOLECULAR_BIOLOGY: 'Molecular Biology',
    SEQUENCING_ANALYSIS: 'Sequencing Analysis',
    BIOINFORMATICS: 'Bioinformatics',
    ACADEMIC_RESEARCH: 'Academic Research',
    SCIENTIFIC_WRITING: 'Scientific Writing',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Opt.',
    GRANT_STRUCTURING: 'Grant Structuring',
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Booking Management</h1>
          <p className="text-secondary-600 mt-1">View, filter, and manage all consultation bookings</p>
        </div>
        <Button variant="outline" onClick={handleExport} disabled={loading}>
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-400" />
              <Input
                placeholder="Search by name, email, or ID..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPagination((p) => ({ ...p, page: 1 }))
                }}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter || ALL_FILTER_VALUE} onValueChange={(v) => { setStatusFilter(v === ALL_FILTER_VALUE ? '' : v); setPagination((p) => ({ ...p, page: 1 })) }}>
              <SelectTrigger>
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_FILTER_VALUE}>All Statuses</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={serviceFilter || ALL_FILTER_VALUE} onValueChange={(v) => { setServiceFilter(v === ALL_FILTER_VALUE ? '' : v); setPagination((p) => ({ ...p, page: 1 })) }}>
              <SelectTrigger>
                <SelectValue placeholder="All Services" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_FILTER_VALUE}>All Services</SelectItem>
                {serviceOptions.map((service) => (
                  <SelectItem key={service} value={service}>{serviceLabels[service]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardContent>
          {loading && bookings.length === 0 ? (
            <div className="py-12 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-500">Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-secondary-500">No bookings found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead className="hidden md:table-cell">Date</TableHead>
                      <TableHead className="hidden md:table-cell">Time</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-secondary-900">{booking.contactName || booking.user.name || 'Unknown'}</p>
                            <p className="text-xs text-secondary-500">{booking.contactEmail || booking.user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>{serviceLabels[booking.serviceType] || booking.serviceType}</TableCell>
                        <TableCell className="hidden md:table-cell">{formatDate(booking.date)}</TableCell>
                        <TableCell className="hidden md:table-cell">{formatTime(booking.timeSlot)} ({booking.duration}min)</TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>{formatDate(booking.createdAt)}</TableCell>
                        <TableCell>
                          <Select
                            value={booking.status}
                            onValueChange={(value) => handleStatusChange(booking.id, value)}
                            disabled={updatingId === booking.id}
                          >
                            <SelectTrigger className="w-[140px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {statusOptions.filter(Boolean).map((status) => (
                                <SelectItem key={status} value={status}>{status}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-secondary-200">
                  <p className="text-sm text-secondary-600">
                    Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
                    {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                    {pagination.total} results
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
                      disabled={pagination.page === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
                      disabled={pagination.page === pagination.pages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
