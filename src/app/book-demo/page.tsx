'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Calendar, Clock, ArrowRight, CheckCircle, Shield, Mail, User, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BookingModal } from '@/components/booking/booking-modal'
import { PublicBookingForm } from '@/components/booking/public-booking-form'
import toast from 'react-hot-toast'

export default function BookDemoPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    // Don't redirect - allow both authenticated and unauthenticated users
  }, [])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    )
  }

  const serviceDescriptions = [
    {
      id: 'EXPERIMENTAL_DESIGN',
      title: 'Experimental Design & Protocol Setup',
      description: 'Rigorous biological hypotheses, positive/negative controls, and assay formulation.',
      icon: CheckCircle,
    },
    {
      id: 'MOLECULAR_BIOLOGY',
      title: 'Molecular Biology & Genetics Assays',
      description: 'Biomolecule isolation, PCR/qPCR profiling, genotyping, primer design.',
      icon: CheckCircle,
    },
    {
      id: 'SEQUENCING_ANALYSIS',
      title: 'Sequencing Coordination & Analysis',
      description: 'NGS data downstream analysis, RNA-Seq, Whole-Exome, targeted sequencing.',
      icon: CheckCircle,
    },
    {
      id: 'BIOINFORMATICS',
      title: 'Bioinformatics & Pipelines',
      description: 'Quality control, read alignment, DGE, variant annotation, pathway enrichment.',
      icon: CheckCircle,
    },
    {
      id: 'ACADEMIC_RESEARCH',
      title: 'Academic Research & Dissertation Support',
      description: 'Study conceptualization, literature mapping, thesis drafting, mock viva defense.',
      icon: CheckCircle,
    },
    {
      id: 'SCIENTIFIC_WRITING',
      title: 'Scientific Writing & Publication',
      description: 'Manuscript authoring, systematic reviews, meta-analyses, reviewer responses.',
      icon: CheckCircle,
    },
    {
      id: 'DIAGNOSTIC_OPTIMIZATION',
      title: 'Diagnostic Assay Optimization',
      description: 'Validation protocols, sensitivity/specificity testing, SOPs, pipeline automation.',
      icon: CheckCircle,
    },
    {
      id: 'GRANT_STRUCTURING',
      title: 'Grant Technical Structuring',
      description: 'Non-dilutive grant drafting, milestone planning, commercialization, regulatory filings.',
      icon: CheckCircle,
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-ink-950 pb-20 pt-32 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 grid-surface opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000,transparent_75%)]" />
          <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label-dark">Virtual Scientific Discovery</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Book a <span className="text-gradient-cyan">Consultation</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Schedule a confidential virtual session with our wet-lab, bioinformatics, and
            publishing consultants. Mutual NDA available upon request.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {serviceDescriptions.map((service) => (
              <Card key={service.id} className="border-secondary-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setModalOpen(true)}>
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 mb-4">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-secondary-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Calendar className="h-10 w-10 text-primary-600 mb-2" />
                <CardTitle>Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-600">Book consultations up to 60 days in advance. Available weekdays 9 AM - 5 PM with 24-hour notice.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary-600 mb-2" />
                <CardTitle>Strict Confidentiality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-600">Mutual NDA available before any data review. All communications encrypted and secure.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Mail className="h-10 w-10 text-primary-600 mb-2" />
                <CardTitle>Automated Confirmation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-600">Instant email confirmations to you and our team. Calendar invites and reminders included.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-secondary-900 mb-2">{session ? 'Book Your Consultation' : 'Request a Consultation'}</h2>
            <p className="text-secondary-600">
              {session
                ? 'Select your service, date, and preferred time slot to book instantly.'
                : 'Fill out the form below and our team will confirm your booking via email.'}
            </p>
          </div>

          <Card className="border-secondary-200">
            <CardHeader>
              <CardTitle>Booking Form</CardTitle>
            </CardHeader>
            <CardContent>
              {session ? (
                <>
                  <Button
                    onClick={() => setModalOpen(true)}
                    size="lg"
                    className="w-full"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Open Booking Calendar
                  </Button>
                  <p className="text-center text-sm text-secondary-500 mt-2">
                    Book instantly with real-time availability
                  </p>
                </>
              ) : (
                <PublicBookingForm
                  onSuccess={() => toast.success('Booking request submitted! Our team will confirm via email.')}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => setModalOpen(false)}
      />
    </div>
  )
}