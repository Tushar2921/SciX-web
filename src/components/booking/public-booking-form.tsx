'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { publicBookingSchema, type PublicBookingInput } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { ArrowRight, CalendarDays, Check, FlaskConical, Loader2, Mail, UserRound } from 'lucide-react'
import toast from 'react-hot-toast'

const serviceOptions = [
  { value: 'EXPERIMENTAL_DESIGN', label: 'Experimental design & protocol setup' },
  { value: 'MOLECULAR_BIOLOGY', label: 'Molecular biology & genetics assays' },
  { value: 'SEQUENCING_ANALYSIS', label: 'Sequencing coordination & analysis' },
  { value: 'BIOINFORMATICS', label: 'Bioinformatics & pipelines' },
  { value: 'ACADEMIC_RESEARCH', label: 'Academic research & dissertation support' },
  { value: 'SCIENTIFIC_WRITING', label: 'Scientific writing & publication' },
  { value: 'DIAGNOSTIC_OPTIMIZATION', label: 'Diagnostic assay optimization' },
  { value: 'GRANT_STRUCTURING', label: 'Grant technical structuring' },
]

export function PublicBookingForm() {
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<PublicBookingInput>({
    resolver: zodResolver(publicBookingSchema),
  })

  const onSubmit = async (data: PublicBookingInput) => {
    setSubmitting(true)
    try {
      const response = await fetch('/api/public-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not send your request')
      toast.success('Thank you. Your consultation request has been sent.')
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return <form onSubmit={handleSubmit(onSubmit)} className="consult-form">
    <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
      <div className="sm:col-span-2"><Label htmlFor="contactName">Your name <span className="text-[#8e8978]">*</span></Label><div className="consult-input-wrap"><UserRound /><Input id="contactName" autoComplete="name" placeholder="Full name" {...register('contactName')} error={errors.contactName?.message} /></div></div>
      <div><Label htmlFor="contactEmail">Email address <span className="text-[#8e8978]">*</span></Label><div className="consult-input-wrap"><Mail /><Input id="contactEmail" type="email" autoComplete="email" placeholder="you@example.com" {...register('contactEmail')} error={errors.contactEmail?.message} /></div></div>
      <div><Label htmlFor="date">Preferred date <span className="text-[#8e8978]">*</span></Label><div className="consult-input-wrap"><CalendarDays /><Input id="date" type="date" min={new Date().toISOString().slice(0, 10)} {...register('date')} error={errors.date?.message} /></div></div>
      <div className="sm:col-span-2"><Label htmlFor="serviceType">What can we help with? <span className="text-[#8e8978]">*</span></Label><Select onValueChange={(value) => setValue('serviceType', value as PublicBookingInput['serviceType'], { shouldValidate: true })}><SelectTrigger id="serviceType" error={!!errors.serviceType}><SelectValue placeholder="Choose the service closest to your needs" /></SelectTrigger><SelectContent>{serviceOptions.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent></Select>{errors.serviceType && <p className="mt-1.5 text-sm text-red-700">{errors.serviceType.message}</p>}</div>
      <div className="sm:col-span-2"><Label htmlFor="notes">Tell us about your project <span className="text-[#8e8978]">*</span></Label><Textarea id="notes" placeholder="Share your research question, current stage, what support you need, and any questions for our team." rows={5} {...register('notes')} error={errors.notes?.message} /><p className="mt-2 text-xs leading-5 text-[#77776e]">A few details help us prepare a useful first conversation.</p></div>
    </div>
    <div className="mt-7 flex flex-col gap-4 border-t border-[#e6e0d2] pt-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-sm text-xs leading-5 text-[#77776e]">We’ll review your request and contact you to confirm the date and arrange a suitable time.</p>
      <Button type="submit" loading={submitting} size="lg" className="consult-submit group min-w-[210px] rounded-full bg-[#343a33] px-7 text-white hover:bg-[#4b5249]">{submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending request</> : <>Send consultation request <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></>}</Button>
    </div>
  </form>
}
