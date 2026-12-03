'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { publicInquirySchema, type PublicInquiryInput } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Send, Mail } from 'lucide-react'
import toast from 'react-hot-toast'

interface PublicInquiryFormProps {
  onSuccess?: () => void
}

const inquiryTypes = [
  { value: 'EXPERIMENTAL_DESIGN', label: 'Experimental Design & Protocol Setup' },
  { value: 'MOLECULAR_BIOLOGY', label: 'Molecular Biology & Genetics Assays' },
  { value: 'SEQUENCING_ANALYSIS', label: 'Sequencing Coordination & Analysis' },
  { value: 'BIOINFORMATICS', label: 'Bioinformatics & Pipelines' },
  { value: 'ACADEMIC_RESEARCH', label: 'Academic Research & Dissertation Support' },
  { value: 'SCIENTIFIC_WRITING', label: 'Scientific Writing & Publication' },
  { value: 'DIAGNOSTIC_OPTIMIZATION', label: 'Diagnostic Assay Optimization' },
  { value: 'GRANT_STRUCTURING', label: 'Grant Technical Structuring' },
]

export function PublicInquiryForm({ onSuccess }: PublicInquiryFormProps) {
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<PublicInquiryInput>({
    resolver: zodResolver(publicInquirySchema),
    defaultValues: {
    },
  })

  const onSubmit = async (data: PublicInquiryInput) => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/public-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || 'Failed to submit inquiry')
      }

      toast.success('Inquiry submitted successfully! We\'ll get back to you soon.')
      onSuccess?.()
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="contactName">Your Name *</Label>
        <Input
          id="contactName"
          autoComplete="name"
          placeholder="Your full name"
          {...register('contactName')}
          error={errors.contactName?.message}
        />
      </div>

      <div>
        <Label htmlFor="contactEmail">Email Address *</Label>
        <Input
          id="contactEmail"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register('contactEmail')}
          error={errors.contactEmail?.message}
        />
      </div>

      <div>
        <Label htmlFor="type">Service *</Label>
        <Select onValueChange={(value) => setValue('type', value as PublicInquiryInput['type'], { shouldValidate: true })}>
          <SelectTrigger id="type" error={!!errors.type}>
            <SelectValue placeholder="Select a SciX service" />
          </SelectTrigger>
          <SelectContent>
            {inquiryTypes.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
      </div>

      <div>
        <Label htmlFor="subject">Subject *</Label>
        <div className="relative mt-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-400" />
          <Input
            id="subject"
            placeholder="Brief summary of your inquiry"
            className="pl-10"
            {...register('subject')}
            error={errors.subject?.message}
          />
        </div>
        {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>}
      </div>

      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          placeholder="Describe your inquiry in detail. Include any relevant project details, timelines, or specific questions..."
          rows={6}
          {...register('message')}
          error={errors.message?.message}
        />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
        <p className="mt-1 text-xs text-secondary-500">Minimum 20 characters, maximum 5000 characters</p>
      </div>

      <Button type="submit" loading={submitting} className="w-full" size="lg">
        <Send className="h-4 w-4 mr-2" />
        {submitting ? 'Submitting...' : 'Submit Inquiry'}
      </Button>

      <p className="text-center text-xs text-secondary-500">
        By submitting, you agree to our{' '}
        <a href="/privacy" className="text-primary-600 hover:underline">Privacy Policy</a>{' '}
        and{' '}
        <a href="/terms" className="text-primary-600 hover:underline">Terms of Service</a>
      </p>
    </form>
  )
}
