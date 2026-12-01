'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Mail, Send, Loader2, Calendar, User, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import toast from 'react-hot-toast'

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

export default function InquiryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const inquiryId = params.id as string
  const [inquiry, setInquiry] = useState<Inquiry | null>(null)
  const [loading, setLoading] = useState(true)
  const [replying, setReplying] = useState(false)
  const [replyMessage, setReplyMessage] = useState('')

  useEffect(() => {
    fetchInquiry()
  }, [inquiryId])

  const fetchInquiry = async () => {
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}`)
      if (res.ok) {
        const data = await res.json()
        setInquiry(data.inquiry)
      } else if (res.status === 404) {
        toast.error('Inquiry not found')
        router.push('/portal/inquiries')
      } else {
        toast.error('Failed to load inquiry')
        router.push('/portal/inquiries')
      }
    } catch (error) {
      toast.error('Failed to load inquiry')
      router.push('/portal/inquiries')
    } finally {
      setLoading(false)
    }
  }

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!replyMessage.trim()) return

    setReplying(true)
    try {
      const res = await fetch(`/api/inquiries/${inquiryId}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: replyMessage, isInternal: false }),
      })

      if (res.ok) {
        toast.success('Reply sent')
        setReplyMessage('')
        fetchInquiry()
      } else {
        const data = await res.json()
        toast.error(data.error || 'Failed to send reply')
      }
    } catch (error) {
      toast.error('Failed to send reply')
    } finally {
      setReplying(false)
    }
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

  if (loading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    )
  }

  if (!inquiry) return null

  return (
    <div className="min-h-screen pt-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/portal/inquiries"
          className="inline-flex items-center gap-2 text-sm text-secondary-600 hover:text-secondary-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inquiries
        </Link>

        <div className="space-y-6">
          {/* Inquiry Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-secondary-900">{inquiry.subject}</h1>
                    {getStatusBadge(inquiry.status)}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-secondary-500">
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-secondary-100 rounded-full">
                      {inquiry.type.replace('_', ' ')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Created {formatDate(inquiry.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Updated {formatDate(inquiry.updatedAt)}
                    </span>
                    {getPriorityBadge(inquiry.priority)}
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                <p className="whitespace-pre-wrap text-secondary-900">{inquiry.message}</p>
              </div>
            </CardContent>
          </Card>

          {/* Replies */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Conversation ({inquiry.replies.length})</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {inquiry.replies.length === 0 ? (
                <div className="text-center py-8">
                  <Mail className="h-12 w-12 text-secondary-300 mx-auto mb-4" />
                  <p className="text-secondary-500">No replies yet</p>
                  <p className="text-sm text-secondary-400 mt-1">Replies from our team will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiry.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className={`p-4 rounded-lg ${reply.isInternal ? 'bg-amber-50 border border-amber-200' : 'bg-white border border-secondary-200'}`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-600 text-sm font-medium">
                          {reply.user.name?.[0] || reply.user.email[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-secondary-900">{reply.user.name || 'Unknown'}</p>
                          <p className="text-xs text-secondary-500">{reply.user.email}</p>
                        </div>
                        {reply.isInternal && (
                          <Badge variant="secondary" className="text-xs ml-auto">Internal Note</Badge>
                        )}
                        <span className="text-xs text-secondary-400 ml-auto">{formatDate(reply.createdAt)}</span>
                      </div>
                      <p className="whitespace-pre-wrap text-secondary-700 ml-10">{reply.message}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Form */}
              <form onSubmit={handleReply} className="mt-6 border-t border-secondary-200 pt-6">
                <h3 className="font-medium text-secondary-900 mb-4">Send a Reply</h3>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="reply">Your Message</Label>
                    <Textarea
                      id="reply"
                      placeholder="Type your reply here..."
                      rows={4}
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" loading={replying} className="w-full sm:w-auto">
                    <Send className="h-4 w-4 mr-2" />
                    {replying ? 'Sending...' : 'Send Reply'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}