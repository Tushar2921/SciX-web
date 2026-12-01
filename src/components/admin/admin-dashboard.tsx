'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Calendar, Mail, Users, TrendingUp, Loader2, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatDate } from '@/lib/utils'

interface Stats {
  bookings: { total: number; pending: number; confirmed: number }
  inquiries: { total: number; submitted: number; inReview: number; completed: number }
  users: number
}

interface RecentBooking {
  id: string
  serviceType: string
  date: string
  status: string
  user: { name: string | null; email: string }
  createdAt: string
}

interface RecentInquiry {
  id: string
  type: string
  subject: string
  status: string
  user: { name: string | null; email: string }
  createdAt: string
}

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentBookings, setRecentBookings] = useState<RecentBooking[]>([])
  const [recentInquiries, setRecentInquiries] = useState<RecentInquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, bookingsRes, inquiriesRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/bookings?limit=5'),
        fetch('/api/admin/inquiries?limit=5'),
      ])

      if (statsRes.ok) {
        const data = await statsRes.json()
        setStats(data.stats)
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

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats?.bookings.total || 0,
      change: stats?.bookings.pending || 0,
      changeLabel: 'pending',
      icon: Calendar,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
      href: '/admin/bookings',
    },
    {
      title: 'Total Inquiries',
      value: stats?.inquiries.total || 0,
      change: (stats?.inquiries.submitted || 0) + (stats?.inquiries.inReview || 0),
      changeLabel: 'awaiting review',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      href: '/admin/inquiries',
    },
    {
      title: 'Registered Users',
      value: stats?.users || 0,
      change: 0,
      changeLabel: 'total',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      href: '/admin/users',
    },
    {
      title: 'Completed',
      value: (stats?.bookings.confirmed || 0) + (stats?.inquiries.completed || 0),
      change: 0,
      changeLabel: 'this period',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      href: '/admin/bookings?status=COMPLETED',
    },
  ]

  const getStatusBadge = (status: string, type: 'booking' | 'inquiry') => {
    const bookingVariants: Record<string, 'default' | 'success' | 'warning' | 'destructive' | 'secondary'> = {
      PENDING: 'warning',
      CONFIRMED: 'success',
      CANCELLED: 'destructive',
      COMPLETED: 'default',
    }
    const inquiryVariants: Record<string, 'default' | 'success' | 'warning' | 'destructive' | 'secondary'> = {
      SUBMITTED: 'warning',
      IN_REVIEW: 'secondary',
      IN_PROGRESS: 'default',
      COMPLETED: 'success',
      CLOSED: 'destructive',
    }
    const variants = type === 'booking' ? bookingVariants : inquiryVariants
    return <Badge variant={variants[status] || 'default'}>{status.replace('_', ' ')}</Badge>
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Admin Dashboard</h1>
          <p className="text-secondary-600 mt-1">Overview of platform activity and metrics</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/bookings?export=csv">
            <Button variant="outline">Export Bookings</Button>
          </Link>
          <Link href="/admin/inquiries?export=csv">
            <Button variant="outline">Export Inquiries</Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-secondary-500">{stat.title}</p>
                  <p className="text-3xl font-bold text-secondary-900 mt-1">{stat.value.toLocaleString()}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm">
                    {stat.change > 0 ? (
                      <>
                        <ArrowUpRight className="h-3.5 w-3.5 text-green-500" />
                        <span className="text-green-600">{stat.change} {stat.changeLabel}</span>
                      </>
                    ) : stat.change < 0 ? (
                      <>
                        <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                        <span className="text-red-600">{Math.abs(stat.change)} {stat.changeLabel}</span>
                      </>
                    ) : (
                      <>
                        <Minus className="h-3.5 w-3.5 text-secondary-400" />
                        <span className="text-secondary-500">{stat.changeLabel}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              <Link
                href={stat.href}
                className="mt-4 inline-flex items-center gap-1 text-sm text-primary-600 hover:underline"
              >
                View details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Bookings</CardTitle>
              <Link href="/admin/bookings" className="text-sm text-primary-600 hover:underline">
                View All
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentBookings.length === 0 ? (
              <p className="text-center py-8 text-secondary-500">No bookings yet</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-secondary-900">
                              {booking.user.name || 'Unknown'}
                            </p>
                            <p className="text-xs text-secondary-500">{booking.user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {booking.serviceType.replace('_', ' ')}
                        </TableCell>
                        <TableCell>{formatDate(booking.date)}</TableCell>
                        <TableCell>{getStatusBadge(booking.status, 'booking')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Inquiries</CardTitle>
              <Link href="/admin/inquiries" className="text-sm text-primary-600 hover:underline">
                View All
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentInquiries.length === 0 ? (
              <p className="text-center py-8 text-secondary-500">No inquiries yet</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentInquiries.map((inquiry) => (
                      <TableRow key={inquiry.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-secondary-900">
                              {inquiry.user.name || 'Unknown'}
                            </p>
                            <p className="text-xs text-secondary-500">{inquiry.user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>{inquiry.type.replace('_', ' ')}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{inquiry.subject}</TableCell>
                        <TableCell>{getStatusBadge(inquiry.status, 'inquiry')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}