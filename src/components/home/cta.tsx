'use client'

import Link from 'next/link'
import { ArrowRight, Calendar, Mail, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'

export function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink-950 py-24 text-white sm:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 grid-surface opacity-45 [mask-image:radial-gradient(ellipse_65%_65%_at_75%_40%,#000,transparent_75%)]" />
        <div className="absolute -right-24 top-0 h-[28rem] w-[28rem] rounded-full bg-stone-500/[0.12] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-stone-400/35 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <Reveal>
          <p className="section-label-dark">Start a conversation</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s move your research from data to publication.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
            Tell us about your study, dataset, or manuscript timeline. Connect directly with a SciX
            scientific consultant. We can discuss confidentiality requirements before you share project materials.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <Mail className="h-4 w-4 text-stone-300" />
              <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                Email
              </p>
              <a
                href="mailto:scixsolutions@gmail.com"
                className="mt-1 block text-xs font-medium text-stone-200 hover:underline"
              >
                scixsolutions@gmail.com
              </a>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <Calendar className="h-4 w-4 text-stone-300" />
              <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                Modality
              </p>
              <p className="mt-1 text-xs font-medium text-slate-200">Virtual Worldwide Sessions</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <ShieldCheck className="h-4 w-4 text-stone-300" />
              <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                Safeguard
              </p>
              <p className="mt-1 text-xs font-medium text-slate-200">Confidentiality discussed up front</p>
            </div>
          </div>
        </Reveal>

        <Reveal variant="right" delay={120}>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-stone-300/20 bg-ink-900/90 p-7 shadow-glow-cyan sm:p-9">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-stone-300">
              Precision EveryTime
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              Initiate your scientific engagement
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Schedule a discovery consultation or send your project brief for a structured scope
              and timeline estimate.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <Link href="/book-demo">
                <Button
                  size="xl"
                  className="group relative w-full overflow-hidden bg-stone-400 text-ink-950 shadow-glow-cyan hover:bg-stone-300"
                >
                  <span className="relative z-10 flex items-center gap-2 font-semibold">
                    Book a Consultation
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>
                <Link href="/book-demo">
                <Button
                  size="xl"
                  variant="outline"
                  className="w-full border-white/20 bg-transparent text-white hover:border-stone-300/40 hover:bg-white/[0.05] hover:text-stone-200"
                >
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
