'use client'

import { useEffect, useState } from 'react'
import { Calendar, Mail, Clock, CheckCircle, AlertCircle, XCircle, Loader2, Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { formatDate, formatTime } from '@/lib/utils'

interface Booking {
  id: string
  serviceType: string
  date: string
  timeSlot: string
  status: string
  createdAt: string
}

interface Inquiry {
  id: string
  type: string
  subject: string
  status: string
  createdAt: string
}

interface Stats {
  bookings: { total: number; pending: number; confirmed: number }
  inquiries: { total: number; submitted: number; inReview: number; completed: number }
}

export function PortalDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [recentInquiries, setRecentInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, bookingsRes, inquiriesRes] = await Promise.all([
        fetch('/api/portal/stats'),
        fetch('/api/bookings?limit=3'),
        fetch('/api/inquiries?limit=3'),
      ])

      if (statsRes.ok) {
        const data = await statsRes.json()
        setStats(data)
      }
      if (bookingsRes.ok) {
        const data = await bookingsRes.json()
        setRecentBookings(data.bookings || [])
      }
      if (inquiriesRes.ok) {
        const data = await inquiriesRes.json()
        setRecentInquiries(data.inquiries || [])
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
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
      SUBMITTED: 'warning',
      IN_REVIEW: 'secondary',
      IN_PROGRESS: 'default',
      CLOSED: 'destructive',
    }
    return <Badge variant={variants[status] || 'default'}>{status.replace('_', ' ')}</Badge>
  }

  const serviceLabels: Record<string, string> = {
    EXPERIMENTAL_DESIGN: 'Experimental Design',
    MOLECULAR_BIOLOGY: 'Molecular Biology',
    SEQUENCING_ANALYSIS: 'Sequencing Analysis',
    BIOINFORMATICS: 'Bioinformatics',
    ACADEMIC_RESEARCH: 'Academic Research',
    SCIENTIFIC_WRITING: 'Scientific Writing',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Optimization',
    GRANT_STRUCTURING: 'Grant Structuring',
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="pt-6">
                <div className="h-4 bg-secondary-200 rounded w-1/4 mb-2" />
                <div className="h-8 bg-secondary-200 rounded w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="animate-pulse"><CardContent className="pt-6"><div className="h-64 bg-secondary-200 rounded" /></CardContent></Card>
          <Card className="animate-pulse"><CardContent className="pt-6"><div className="h-64 bg-secondary-200 rounded" /></CardContent></Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-600 mt-1">Welcome back! Here's an overview of your activity.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/portal/bookings">
            <Button>View All Bookings</Button>
          </Link>
          <Link href="/portal/inquiries">
            <Button variant="outline">View All Inquiries</Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-secondary-500">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-secondary-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary-900">{stats?.bookings.total || 0}</div>
            <p className="text-xs text-secondary-500">
              {stats?.bookings.pending || 0} pending • {stats?.bookings.confirmed || 0} confirmed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-secondary-500">Total Inquiries</CardTitle>
            <Mail className="h-4 w-4 text-secondary-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary-900">{stats?.inquiries.total || 0}</div>
            <p className="text-xs text-secondary-500">
              {stats?.inquiries.submitted || 0} submitted • {stats?.inquiries.inReview || 0} in review
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-secondary-500">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary-900">
              {(stats?.bookings.confirmed || 0) + (stats?.inquiries.completed || 0)}
            </div>
            <p className="text-xs text-secondary-500">Bookings & inquiries completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-secondary-500">Active</CardTitle>
            <Clock className="h-4 w-4 text-primary-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary-900">
              {(stats?.bookings.pending || 0) + (stats?.inquiries.submitted || 0) + (stats?.inquiries.inReview || 0)}
            </div>
            <p className="text-xs text-secondary-500">Currently in progress</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Bookings</CardTitle>
              <Link href="/portal/bookings" className="text-sm text-primary-600 hover:underline">
                View All
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentBookings.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-secondary-300 mx-auto mb-3" />
                <p className="text-secondary-500">No bookings yet</p>
                <Link href="/book-demo" className="mt-3 inline-block">
                  <Button size="sm">Book Your First Consultation</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary-100 rounded-lg">
                        <Calendar className="h-5 w-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-secondary-900">
                          {serviceLabels[booking.serviceType] || booking.serviceType}
                        </p>
                        <p className="text-sm text-secondary-500">
                          {formatDate(booking.date)} at {formatTime(booking.timeSlot)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(booking.status)}
                      <Link href={`/portal/bookings/${booking.id}`} className="text-sm text-primary-600 hover:underline">
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Inquiries</CardTitle>
              <Link href="/portal/inquiries" className="text-sm text-primary-600 hover:underline">
                View All
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentInquiries.length === 0 ? (
              <div className="text-center py-8">
                <Mail className="h-12 w-12 text-secondary-300 mx-auto mb-3" />
                <p className="text-secondary-500">No inquiries yet</p>
                <Link href="/contact" className="mt-3 inline-block">
                  <Button size="sm">Submit Your First Inquiry</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="flex items-start justify-between gap-4 p-4 bg-secondary-50 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Mail className="h-4 w-4 text-secondary-400" />
                        <span className="text-xs text-secondary-500">{inquiry.type.replace('_', ' ')}</span>
                      </div>
                      <p className="font-medium text-secondary-900 truncate">{inquiry.subject}</p>
                      <p className="text-sm text-secondary-500">Submitted {formatDate(inquiry.createdAt)}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {getStatusBadge(inquiry.status)}
                      <Link href={`/portal/inquiries/${inquiry.id}`} className="text-sm text-primary-600 hover:underline">
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/book-demo">
              <Button variant="outline" className="h-24 flex-flex-col gap-2">
                <Calendar className="h-8 w-8 mx-auto" />
                <span>Book a Consultation</span>
              </Button>
            </Link>
            <Link href="/portal/inquiries/new">
              <Button variant="outline" className="h-24 flex flex-col gap-2">
                <Mail className="h-8 w-8 mx-auto" />
                <span>Submit Inquiry</span>
              </Button>
            </Link>
            <Link href="/portal/settings">
              <Button variant="outline" className="h-24 flex flex-col gap-2">
                <Settings className="h-8 w-8 mx-auto" />
                <span>Update Profile</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}