'use client'

import { useEffect, useState } from 'react'
import { Search, Download, Loader2, ChevronLeft, ChevronRight, MessageSquare, Mail } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { formatDate } from '@/lib/utils'
import toast from 'react-hot-toast'

interface Inquiry {
  id: string
  type: string
  subject: string
  message: string
  status: string
  priority: number
  assignedTo: string | null
  createdAt: string
  updatedAt: string
  contactName?: string | null
  contactEmail?: string | null
  user: { id: string; name: string | null; email: string }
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

const ALL_FILTER_VALUE = 'ALL'
const statusOptions = ['SUBMITTED', 'IN_REVIEW', 'SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CLOSED']
const typeOptions = ['GENERAL', 'DEMO_REQUEST', 'PROJECT_UPDATE', 'TECHNICAL_SUPPORT', 'BILLING', 'PARTNERSHIP']

export function AdminInquiryManagement() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 20, total: 0, pages: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [replyingToId, setReplyingToId] = useState<string | null>(null)
  const [replyMessage, setReplyMessage] = useState('')
  const [replyInternal, setReplyInternal] = useState(false)

  const fetchInquiries = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      })
      if (search) params.append('search', search)
      if (statusFilter) params.append('status', statusFilter)
      if (typeFilter) params.append('type', typeFilter)

      const res = await fetch(`/api/admin/inquiries?${params}`)
      if (res.ok) {
        const data = await res.json()
        setInquiries(data.inquiries)
        setPagination(data.pagination)
      }
    } catch (error) {
      console.error('Failed to fetch inquiries:', error)
      toast.error('Failed to load inquiries')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [pagination.page, search, statusFilter, typeFilter])

  const handleStatusChange = async (inquiryId: string, newStatus: string) => {
    setUpdatingId(inquiryId)
    try {
      const res = await fetch('/api/admin/inquiries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: inquiryId, status: newStatus }),
      })

      if (res.ok) {
        toast.success('Inquiry status updated')
        fetchInquiries()
      } else {
        toast.error('Failed to update status')
      }
    } catch (error) {
      toast.error('Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleReply = async (inquiryId: string) => {
    if (!replyMessage.trim()) {
      toast.error('Reply message cannot be empty')
      return
    }

    setReplyingToId(inquiryId)
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: replyMessage, isInternal: replyInternal }),
      })

      if (res.ok) {
        toast.success('Reply sent')
        setReplyMessage('')
        setReplyInternal(false)
        setSelectedInquiry(null)
        fetchInquiries()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to send reply')
      }
    } catch (error) {
      toast.error('Failed to send reply')
    } finally {
      setReplyingToId(null)
    }
  }

  const handleExport = () => {
    window.open('/api/admin/inquiries?export=csv', '_blank')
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Inquiry Management</h1>
          <p className="text-secondary-600 mt-1">View, filter, and manage all client inquiries</p>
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
                placeholder="Search by name, email, subject, or ID..."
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
            <Select value={typeFilter || ALL_FILTER_VALUE} onValueChange={(v) => { setTypeFilter(v === ALL_FILTER_VALUE ? '' : v); setPagination((p) => ({ ...p, page: 1 })) }}>
              <SelectTrigger>
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_FILTER_VALUE}>All Types</SelectItem>
                {typeOptions.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inquiries Table */}
      <Card>
        <CardContent>
          {loading && inquiries.length === 0 ? (
            <div className="py-12 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-secondary-500">Loading inquiries...</p>
            </div>
          ) : inquiries.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-secondary-500">No inquiries found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="max-w-[300px]">Subject</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="w-[120px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inquiries.map((inquiry) => (
                      <TableRow key={inquiry.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-secondary-900">{inquiry.contactName || inquiry.user.name || 'Unknown'}</p>
                            <p className="text-xs text-secondary-500">{inquiry.contactEmail || inquiry.user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>{inquiry.type.replace('_', ' ')}</TableCell>
                        <TableCell className="max-w-[300px] truncate">{inquiry.subject}</TableCell>
                        <TableCell>{getPriorityBadge(inquiry.priority)}</TableCell>
                        <TableCell>{getStatusBadge(inquiry.status)}</TableCell>
                        <TableCell>{formatDate(inquiry.createdAt)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedInquiry(inquiry)}
                            >
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                            <Select
                              value={inquiry.status}
                              onValueChange={(value) => handleStatusChange(inquiry.id, value)}
                              disabled={updatingId === inquiry.id}
                            >
                              <SelectTrigger className="w-[140px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {statusOptions.filter(Boolean).map((status) => (
                                  <SelectItem key={status} value={status}>{status.replace('_', ' ')}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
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

      {/* Reply Dialog */}
      <Dialog open={!!selectedInquiry} onOpenChange={(open) => { if (!open) setSelectedInquiry(null) }}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          {selectedInquiry && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedInquiry.subject}</DialogTitle>
                <DialogDescription>
                  From: {selectedInquiry.contactName || selectedInquiry.user.name || 'Unknown'} ({selectedInquiry.contactEmail || selectedInquiry.user.email}) •{' '}
                  Type: {selectedInquiry.type.replace('_', ' ')} •{' '}
                  Status: {selectedInquiry.status.replace('_', ' ')}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-secondary-50 rounded-lg">
                  <p className="text-sm text-secondary-500 mb-2">Original Message</p>
                  <p className="whitespace-pre-wrap text-secondary-900">{selectedInquiry.message}</p>
                </div>

                {selectedInquiry.replies.length > 0 && (
                  <div>
                    <h4 className="font-medium text-secondary-900 mb-3">Conversation History</h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {selectedInquiry.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className={`p-4 rounded-lg ${reply.isInternal ? 'bg-amber-50 border border-amber-200' : 'bg-white border border-secondary-200'}`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-sm text-secondary-900">{reply.user.name || 'Unknown'}</span>
                            <span className="text-xs text-secondary-500">{reply.user.email}</span>
                            {reply.isInternal && <Badge variant="secondary" className="text-xs">Internal</Badge>}
                            <span className="text-xs text-secondary-400 ml-auto">{formatDate(reply.createdAt)}</span>
                          </div>
                          <p className="whitespace-pre-wrap text-secondary-700 text-sm">{reply.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-secondary-200 pt-4">
                <h4 className="font-medium text-secondary-900 mb-3">Send Reply</h4>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="reply-message">Message</Label>
                    <Textarea
                      id="reply-message"
                      placeholder="Type your reply here..."
                      rows={4}
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                    />
                  </div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={replyInternal}
                      onChange={(e) => setReplyInternal(e.target.checked)}
                      className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-secondary-700">Internal note (visible only to admins)</span>
                  </label>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setSelectedInquiry(null)}>
                      Cancel
                    </Button>
                    <Button onClick={() => handleReply(selectedInquiry.id)} loading={replyingToId === selectedInquiry.id}>
                      <Mail className="h-4 w-4 mr-2" />
                      Send Reply
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
