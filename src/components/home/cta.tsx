'use client'

import Link from 'next/link'
import { ArrowRight, Mail, Calendar, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Accelerate Your Research?
            </h2>
            <p className="text-primary-100 text-lg mb-8">
              Connect with a SciX scientific consultant to scope your research requirements.
              Virtual consultations available worldwide with strict confidentiality safeguards.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-primary-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Email</p>
                  <p className="text-sm">scixsolutions@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-primary-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Consultation Modality</p>
                  <p className="text-sm">Virtual / Scheduled Client Meeting Sessions</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-primary-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-white">Confidentiality</p>
                  <p className="text-sm">Mutual NDA Available Prior to Data Review</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Initiate Your Scientific Engagement</h3>
              <p className="text-primary-200 mb-6">Book a consultation or submit an inquiry</p>

              <div className="space-y-4">
                <Link href="/book-demo">
                  <Button size="lg" className="w-full gap-2 bg-primary-500 hover:bg-primary-400 text-white">
                    Book a Consultation
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                    Submit an Inquiry
                  </Button>
                </Link>
              </div>

              <p className="mt-6 text-sm text-primary-300">
                All engagements begin with a confidential discovery call. Mutual NDA available upon request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}