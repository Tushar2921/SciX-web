import { Metadata } from 'next'
import { Lock, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'
import { Talents } from '@/components/home/talents'
import { Partners } from '@/components/home/partners'
import { Advantages } from '@/components/home/advantages'
import { CTA } from '@/components/home/cta'
import { Reveal } from '@/components/ui/reveal'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about SciX Solutions, our integrated wet-to-dry lab talents, academic partnerships, and commitment to scientific clarity.',
}

const values = [
  {
    icon: ShieldCheck,
    badge: 'Ethics First',
    title: 'Scientific integrity',
    description:
      'Rigorous experimental controls, transparent statistics, and honest biological interpretation guide every single deliverable.',
  },
  {
    icon: RefreshCw,
    badge: 'Audit Ready',
    title: 'Reproducible work',
    description:
      'Every protocol, pipeline parameter, and analytical assumption is documented clearly so findings stand up to peer verification.',
  },
  {
    icon: Sparkles,
    badge: 'Clarity Driven',
    title: 'Clear communication',
    description:
      'We bridge wet-lab results, computational outputs, and publication-grade writing so teams make confident next steps.',
  },
  {
    icon: Lock,
    badge: 'NDA Secured',
    title: 'Strict confidentiality',
    description:
      'Unpublished datasets, assay formulations, and intellectual property remain protected under mutual NDA safeguards.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pb-20 pt-32 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 grid-surface opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000,transparent_75%)]" />
          <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label-dark">About SciX Solutions</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Where science meets{' '}
            <span className="text-gradient-cyan">clarity &amp; rigor.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Integrated wet-to-dry lab research, bioinformatics, and scientific publishing — built
            around careful execution, institutional collaboration, and Precision EveryTime.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28 dark:bg-ink-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <Reveal>
            <p className="section-label">Our mission</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-secondary-950 sm:text-4xl dark:text-white">
              Useful science, thoughtfully delivered.
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-base leading-8 text-secondary-600 sm:text-lg dark:text-slate-300">
            <p>
              SciX Solutions partners with scholars, clinicians, academic laboratories, and
              biotech teams from experimental planning and molecular biology assays through NGS
              bioinformatics and international peer-reviewed publication.
            </p>
            <p>
              By bringing benchtop expertise, computational pipelines, and scientific editors into
              one accountable practice, we eliminate fragmented handoffs and help every research
              question reach defensible, well-documented outcomes.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f6fcfd] py-20 sm:py-24 dark:bg-ink-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="section-label">Guiding principles</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-secondary-950 dark:text-white">
              What guides our work
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal
                key={value.title}
                as="article"
                delay={index * 80}
                className="group card-hover rounded-2xl border border-cyan-950/10 bg-white p-6 hover:border-cyan-600/35 hover:shadow-glow-soft dark:border-white/10 dark:bg-ink-950/90"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="icon-tile-light h-10 w-10">
                    <value.icon className="h-5 w-5" />
                  </span>
                  <span className="chip">{value.badge}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-secondary-950 dark:text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-secondary-600 dark:text-slate-300">
                  {value.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Talents />
      <Partners />
      <Advantages />
      <CTA />
    </>
  )
}
