import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Capabilities } from '@/components/home/capabilities'
import { Services } from '@/components/home/services'
import { Workflow } from '@/components/home/workflow'
import { Partners } from '@/components/home/partners'
import { Advantages } from '@/components/home/advantages'
import { CTA } from '@/components/home/cta'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore SciX Solutions’ integrated wet-lab, NGS bioinformatics, academic mentorship, diagnostic validation, and scientific publishing services.',
}

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-20 pt-32 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 grid-surface opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000,transparent_75%)]" />
          <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label-dark">How we can help</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Core Capabilities &amp;{' '}
            <span className="text-gradient-cyan">Service Verticals</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            End-to-end support from experimental design and molecular assays to NGS bioinformatics
            pipelines, academic dissertations, diagnostic validation, and peer-reviewed publication.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/book-demo">
              <Button className="gap-2 bg-cyan-400 font-semibold text-ink-950 hover:bg-cyan-300">
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:border-cyan-300/40 hover:bg-white/[0.06] hover:text-cyan-200"
              >
                Submit a Brief
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Capabilities />
      <Services />
      <Workflow />
      <Partners />
      <Advantages />
      <CTA />
    </>
  )
}
