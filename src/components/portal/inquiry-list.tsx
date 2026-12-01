'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Mail, MessageSquare, ChevronRight, Loader2, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { formatDate } from '@/lib/utils'

interface Inquiry {
  id: string
  type: string
  subject: string
  message: string
  status: string
  priority: number
  createdAt: string
  updatedAt: string
  replies: Array<{
    id: string
    message: string
    isInternal: boolean
    createdAt: string
    user: { id: string; name: string | null; email: string }
  }>
}

interface Pagination {
  page: number
  limit: number
  total: number
  pages: number
}

export function InquiryList() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 10, total: 0, pages: 0 })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const fetchInquiries = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      })
      if (statusFilter) params.append('status', statusFilter)

      const res = await fetch(`/api/inquiries?${params}`)
      if (res.ok) {
        const data = await res.json()
        setInquiries(data.inquiries)
        setPagination(data.pagination)
      }
    } catch (error) {
      console.error('Failed to fetch inquiries:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [pagination.page, statusFilter])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    const statusMap: Record<string, string> = {
      all: '',
      submitted: 'SUBMITTED',
      in_review: 'IN_REVIEW',
      in_progress: 'IN_PROGRESS',
      completed: 'COMPLETED',
    }
    setStatusFilter(statusMap[tab] || '')
    setPagination((p) => ({ ...p, page: 1 }))
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'success' | 'warning' | 'destructive' | 'secondary'> = {
      SUBMITTED: 'warning',
      IN_REVIEW: 'secondary',
      SCHEDULED: 'default',
      IN_PROGRESS: 'default',
      COMPLETED: 'success',
      CLOSED: 'destructive',
    }
    return <Badge variant={variants[status] || 'default'}>{status.replace('_', ' ')}</Badge>
  }

  const getPriorityBadge = (priority: number) => {
    if (priority >= 4) return <Badge variant="destructive">High</Badge>
    if (priority >= 2) return <Badge variant="warning">Medium</Badge>
    return <Badge variant="success">Low</Badge>
  }

  if (loading && inquiries.length === 0) {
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
          <h1 className="text-2xl font-bold text-secondary-900">My Inquiries</h1>
          <p className="text-secondary-600 mt-1">View and manage your inquiries and project updates</p>
        </div>
        <Link href="/portal/inquiries/new">
          <Button>
            <Mail className="h-4 w-4 mr-2" />
            New Inquiry
          </Button>
        </Link>
      </div>

      {/* Tabs for filtering */}
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="submitted">Submitted</TabsTrigger>
          <TabsTrigger value="in_review">In Review</TabsTrigger>
          <TabsTrigger value="in_progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Inquiries List */}
      {inquiries.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Mail className="h-12 w-12 text-secondary-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-secondary-900 mb-2">
              {statusFilter ? 'No inquiries with this status' : 'No inquiries yet'}
            </h3>
            <p className="text-secondary-500 mb-4">
              {statusFilter ? 'Try a different filter.' : 'Submit your first inquiry to get started.'}
            </p>
            {!statusFilter && (
              <Link href="/portal/inquiries/new">
                <Button>Submit Inquiry</Button>
              </Link>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <Card key={inquiry.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-secondary-900 truncate">{inquiry.subject}</h3>
                      <span className="text-xs text-secondary-500 px-2 py-0.5 bg-secondary-100 rounded-full">
                        {inquiry.type.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-secondary-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Submitted {formatDate(inquiry.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Updated {formatDate(inquiry.updatedAt)}
                      </span>
                      {getPriorityBadge(inquiry.priority)}
                    </div>
                    <p className="mt-2 text-secondary-600 line-clamp-2">{inquiry.message}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="flex items-center gap-2">
                      {getStatusBadge(inquiry.status)}
                    </div>
                    <Link
                      href={`/portal/inquiries/${inquiry.id}`}
                      className="text-sm text-primary-600 hover:underline font-medium flex items-center gap-1"
                    >
                      View Details
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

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
                  <ChevronRight className="h-4 w-4 rotate-180" />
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
        </div>
      )}
    </div>
  )
}