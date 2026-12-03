'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Mail, MapPin, Phone, Shield, Clock, ArrowRight, Send, User, Lock, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { InquiryForm } from '@/components/portal/inquiry-form'
import { PublicInquiryForm } from '@/components/booking/public-inquiry-form'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [showInquiryForm, setShowInquiryForm] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated' && showInquiryForm) {
      router.push('/login?callbackUrl=/contact')
    }
  }, [status, router, showInquiryForm])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    )
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'scixsolutions@gmail.com',
      description: 'Primary contact for all inquiries',
      href: 'mailto:scixsolutions@gmail.com',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Virtual Worldwide',
      description: 'Consultations conducted virtually',
    },
    {
      icon: Phone,
      title: 'Meeting',
      value: 'Scheduled Sessions',
      description: 'Book via our consultation system',
    },
    {
      icon: Shield,
      title: 'Confidentiality',
      value: 'Mutual NDA Available',
      description: 'Before any data review',
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-ink-950 pb-20 pt-32 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 grid-surface opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000,transparent_75%)]" />
          <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-stone-400/10 blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label-dark">Direct Scientific Support</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Contact <span className="text-gradient-cyan">SciX Solutions</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Have questions about our services or academic collaborations? All communications are
            handled confidentially with mutual NDA safeguards available prior to data review.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-secondary-900 mb-8">Get in Touch</h2>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <Card key={index} className="border-secondary-200 hover:border-primary-300 transition-colors">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 flex-shrink-0">
                          <item.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-secondary-900">{item.title}</h3>
                          <p className="text-secondary-600 mt-1">{item.value}</p>
                          <p className="text-sm text-secondary-500 mt-1">{item.description}</p>
                          {item.href && (
                            <a href={item.href} className="mt-2 inline-flex items-center gap-1 text-sm text-primary-600 hover:underline">
                              Contact us
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="contact-response-card border-[#ddd8ca] bg-[#f4f1e8] dark:border-[#45483f] dark:bg-[#2b302b]">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8e4d8] text-[#686957] flex-shrink-0 dark:bg-[#383d36] dark:text-[#d3cfbf]">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900">Response Time</h3>
                        <p className="text-secondary-600 mt-1">We typically respond within 24 hours on business days.</p>
                        <p className="text-sm text-secondary-500 mt-1">For urgent matters, please indicate in your inquiry subject.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Inquiry Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Submit an Inquiry</CardTitle>
                  <p className="text-secondary-600">Fill out the form below and we\'ll get back to you shortly.</p>
                </CardHeader>
                <CardContent>
                  {!session ? (
                    <PublicInquiryForm onSuccess={() => toast.success('Inquiry submitted successfully!')} />
                  ) : (
                    <InquiryForm
                      onSuccess={() => setShowInquiryForm(false)}
                    />
                  )}
                </CardContent>
              </Card>

              <Card className="mt-6 border-secondary-200">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-secondary-900 mb-4">Other Ways to Connect</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Link href="/book-demo" className="flex items-center gap-3 p-4 rounded-lg border border-secondary-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                      <Calendar className="h-6 w-6 text-primary-600" />
                      <div>
                        <p className="font-medium text-secondary-900">Book a Consultation</p>
                        <p className="text-sm text-secondary-500">Schedule a virtual meeting</p>
                      </div>
                    </Link>
                    <Link href="/services" className="flex items-center gap-3 p-4 rounded-lg border border-secondary-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                      <Shield className="h-6 w-6 text-primary-600" />
                      <div>
                        <p className="font-medium text-secondary-900">Explore Services</p>
                        <p className="text-sm text-secondary-500">View all our capabilities</p>
                      </div>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
