'use client'

import { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { bookingSchema, type BookingInput } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Turnstile } from '@/components/ui/turnstile'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Calendar, Clock, Loader2, CheckCircle, AlertCircle, X } from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'
import toast from 'react-hot-toast'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

const serviceOptions = [
  { value: 'EXPERIMENTAL_DESIGN', label: 'Experimental Design & Protocol Setup' },
  { value: 'MOLECULAR_BIOLOGY', label: 'Molecular Biology & Genetics Assays' },
  { value: 'SEQUENCING_ANALYSIS', label: 'Sequencing Coordination & Analysis' },
  { value: 'BIOINFORMATICS', label: 'Bioinformatics & Pipelines' },
  { value: 'ACADEMIC_RESEARCH', label: 'Academic Research & Dissertation Support' },
  { value: 'SCIENTIFIC_WRITING', label: 'Scientific Writing & Publication' },
  { value: 'DIAGNOSTIC_OPTIMIZATION', label: 'Diagnostic Assay Optimization' },
  { value: 'GRANT_STRUCTURING', label: 'Grant Technical Structuring' },
]

const durationOptions = [
  { value: '30', label: '30 minutes' },
  { value: '60', label: '60 minutes (default)' },
  { value: '90', label: '90 minutes' },
  { value: '120', label: '120 minutes' },
]

export function BookingModal({ isOpen, onClose, onSuccess }: BookingModalProps) {
  const [timeSlots, setTimeSlots] = useState<{ date: string; startTime: string; endTime: string; available: boolean; remaining: number }[]>([])
  const [selectedDate, setSelectedDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      duration: 60,
    },
  })

  const watchedServiceType = watch('serviceType')
  const watchedDate = watch('date')

  // Fetch time slots when service type or date changes
  useEffect(() => {
    if (watchedDate) {
      fetchTimeSlots(watchedDate)
    }
  }, [watchedDate])

  const fetchTimeSlots = async (date: string) => {
    setLoading(true)
    try {
      const start = new Date(date)
      start.setHours(0, 0, 0, 0)
      const end = new Date(date)
      end.setHours(23, 59, 59, 999)

      const res = await fetch(`/api/time-slots?start=${start.toISOString()}&end=${end.toISOString()}`)
      const data = await res.json()
      if (data.slots) {
        setTimeSlots(data.slots)
      }
    } catch (error) {
      console.error('Failed to fetch time slots:', error)
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data: BookingInput) => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, turnstileToken }),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Failed to create booking')
      }

      toast.success('Booking confirmed! Check your email for details.')
      onClose()
      onSuccess?.()
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleTurnstileChange = useCallback((token: string) => {
    setTurnstileToken(token)
  }, [])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book a Consultation</DialogTitle>
          <DialogDescription>
            Schedule a virtual meeting with our scientific consultants. Select your service, date, and preferred time slot.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="serviceType">Service Type *</Label>
              <Select
              onValueChange={(value) => {
                setValue('serviceType', value as any, { shouldValidate: true })
                setValue('timeSlot', '')
              }}
            >
              <SelectTrigger id="serviceType" error={!!errors.serviceType}>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.serviceType && (
              <p className="mt-1 text-sm text-red-600">{errors.serviceType.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="date">Preferred Date *</Label>
            <Input
              id="date"
              type="date"
              min={new Date().toISOString().split('T')[0]}
              max={new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
              {...register('date')}
              error={errors.date?.message}
              onChange={(e) => {
                setValue('date', e.target.value, { shouldValidate: true })
                setValue('timeSlot', '')
              }}
            />
            {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
          </div>

          <div>
            <Label htmlFor="timeSlot">Time Slot *</Label>
            {loading ? (
              <div className="flex items-center gap-2 text-secondary-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading available slots...
              </div>
            ) : timeSlots.length === 0 ? (
              <p className="text-sm text-secondary-500">No available slots for this date. Please select another date.</p>
            ) : (
              <Select onValueChange={(value) => setValue('timeSlot', value, { shouldValidate: true })}>
                <SelectTrigger id="timeSlot" error={!!errors.timeSlot}>
                  <SelectValue placeholder="Select a time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem
                      key={`${slot.date}-${slot.startTime}`}
                      value={slot.startTime}
                      disabled={!slot.available}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span>{slot.startTime} - {slot.endTime}</span>
                        {slot.available ? (
                          <span className="text-green-600 text-xs">{slot.remaining} spot{slot.remaining !== 1 ? 's' : ''} left</span>
                        ) : (
                          <span className="text-red-600 text-xs">Fully booked</span>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {errors.timeSlot && <p className="mt-1 text-sm text-red-600">{errors.timeSlot.message}</p>}
          </div>

          <div>
            <Label htmlFor="duration">Duration</Label>
            <Select onValueChange={(value) => setValue('duration', Number(value), { shouldValidate: true })}>
              <SelectTrigger id="duration">
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                {durationOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any specific topics, questions, or requirements for the consultation..."
              rows={3}
              {...register('notes')}
            />
          </div>

          <div>
            <Label>Verification</Label>
            <Turnstile id="turnstile-container-auth-booking" onVerify={handleTurnstileChange} />
            {errors.turnstileToken && <p className="mt-1 text-sm text-red-600">{errors.turnstileToken.message}</p>}
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={submitting} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" loading={submitting} className="flex-1">
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
