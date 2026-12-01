'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle, Shield, Zap, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  const stats = [
    { value: '500+', label: 'Projects Delivered' },
    { value: '50+', label: 'Publications Supported' },
    { value: '95%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Data Confidentiality' },
  ]

  const trustIndicators = [
    { icon: Shield, label: 'Strict NDA & Confidentiality' },
    { icon: CheckCircle, label: 'Reproducible Methodologies' },
    { icon: Zap, label: '50% Faster Timelines' },
    { icon: Users, label: 'Expert Scientific Team' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700 mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            Now Offering: Virtual Consultations Worldwide
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary-900 tracking-tight mb-6 animate-slide-up">
            Where Science Meets Clarity
            <br />
            <span className="text-primary-600">Integrated Wet-to-Dry Lab Research</span>
            <br />
            <span className="text-accent-600">& Scientific Publishing</span>
          </h1>

          <p className="text-lg sm:text-xl text-secondary-600 mb-10 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
            SciX Solutions delivers complete, rigorous end-to-end solutions bridging benchtop molecular biology
            and genetics assays to high-throughput bioinformatics, multi-omics analytics, academic dissertation
            assistance, and international peer-reviewed publication.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Link href="/book-demo">
              <Button size="xl" className="gap-2">
                Book a Consultation
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="xl" variant="outline">
                Explore Services
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-secondary-500 animate-fade-in" style={{ animationDelay: '300ms' }}>
            {trustIndicators.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <item.icon className="h-4 w-4 text-primary-600" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-secondary-200 hover:border-primary-200 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-1">{stat.value}</div>
              <div className="text-sm text-secondary-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowRight className="h-6 w-6 text-secondary-400 rotate-90" />
      </div>
    </section>
  )
}