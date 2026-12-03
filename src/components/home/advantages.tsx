import {
  CheckCircle2,
  Compass,
  FileText,
  FlaskConical,
  Layers,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

const advantages = [
  {
    icon: ShieldCheck,
    badge: 'Confidentiality',
    title: 'Thoughtful data handling',
    description:
      'We can discuss confidentiality requirements before you share unpublished data and agree on a suitable handling process for your project.',
  },
  {
    icon: RefreshCw,
    badge: 'Reproducible',
    title: 'Transparent & reproducible methods',
    description:
      'We document agreed workflows, analysis choices, and key settings so the work can be reviewed and understood.',
  },
  {
    icon: FlaskConical,
    badge: 'Research integrity',
    title: 'Evidence-led interpretation',
    description:
      'We adhere strictly to research ethics , honest statistics, grounded biological interpretation, and zero selective reporting.',
  },
  {
    icon: Layers,
    badge: 'Careful review',
    title: 'Clear, considered deliverables',
    description:
      'We review agreed outputs for scientific consistency, statistical presentation, and clear communication before delivery.',
  },
]

const engagementPhases = [
  {
    phase: 'Phase · Scope',
    title: 'Discover',
    icon: Compass,
    description: 'Confidential discovery call to align on research goals, dataset readiness, and clear deliverables.',
  },
  {
    phase: 'Phase · Architecture',
    title: 'Design',
    icon: Sparkles,
    description: 'Jointly finalize experimental controls, computational parameters, milestones, and review checkpoints.',
  },
  {
    phase: 'Phase · Execution',
    title: 'Deliver',
    icon: FlaskConical,
    description: 'Execute molecular assays, NGS bioinformatics pipelines, or diagnostic validation cleanly to spec.',
  },
  {
    phase: 'Phase · Synthesis',
    title: 'Interpret',
    icon: FileText,
    description: 'Translate findings into biological context, vector figures, and clearly structured scientific drafts.',
  },
  {
    phase: 'Phase · Defense',
    title: 'Move forward',
    icon: MessageSquare,
    description: 'Support submission, point-by-point reviewer responses, and mock thesis viva preparation.',
  },
]

export function Advantages() {
  return (
    <section
      id="advantages"
      className="relative overflow-hidden bg-white py-24 sm:py-32 dark:bg-ink-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <Reveal>
            <p className="section-label">The SciX standard</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-secondary-950 sm:text-[2.6rem] dark:text-white">
              Rigorous science. Clear collaboration.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xl leading-7 text-secondary-600 lg:pb-1 dark:text-slate-300">
              Built around the realities of laboratory benchwork, computational scrutiny, and peer
              review , without unnecessary friction.
            </p>
          </Reveal>
        </div>

        {/* Non-numbered Integrity Pillars */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {advantages.map((advantage, index) => (
            <Reveal
              key={advantage.title}
              as="article"
              delay={index * 80}
              className="group card-hover relative overflow-hidden rounded-2xl border border-secondary-200 bg-secondary-50/45 p-7 hover:border-stone-600/35 hover:bg-white hover:shadow-glow-soft dark:border-white/10 dark:bg-ink-900/75 dark:hover:border-stone-400/35"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="icon-tile-light h-11 w-11 transition-transform duration-500 group-hover:-translate-y-0.5">
                  <advantage.icon className="h-5 w-5" />
                </span>
                <span className="chip">{advantage.badge}</span>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-secondary-950 dark:text-white">
                {advantage.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-secondary-600 dark:text-slate-300">
                {advantage.description}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Non-numbered End-to-End Engagement Lifecycle */}
        <Reveal delay={120} className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-stone-300/15 bg-ink-950 px-6 py-14 text-white sm:px-12 sm:py-16">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 grid-surface opacity-30" />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-stone-500/15 blur-[100px]" />
            </div>

            <div className="relative max-w-2xl">
              <p className="section-label-dark">Engagement lifecycle</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                An end-to-end research cadence
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-300">
                A transparent, milestone-driven rhythm from the first confidential briefing through
                final publication or viva defense.
              </p>
            </div>

            {/* Animated Signal Rail above the 5 non-numbered phase cards */}
            <div className="relative mt-12">
              <svg
                aria-hidden
                viewBox="0 0 1000 6"
                preserveAspectRatio="none"
                className="mb-6 hidden h-1.5 w-full md:block"
              >
                <line x1="20" y1="3" x2="980" y2="3" stroke="#155e75" strokeWidth="1.5" />
                <line x1="20" y1="3" x2="980" y2="3" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.5" />
              </svg>

              <div className="grid gap-4 md:grid-cols-5">
                {engagementPhases.map((item) => (
                  <div
                    key={item.title}
                    className="group relative flex flex-col rounded-2xl border border-white/10 bg-ink-900/75 p-5 transition-all duration-300 hover:border-stone-300/40 hover:bg-ink-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="icon-tile h-9 w-9">
                        <item.icon className="h-4 w-4 text-stone-300" />
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-stone-400/50 transition-colors group-hover:text-stone-300" />
                    </div>
                    <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-stone-300/80">
                      {item.phase}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-white transition-colors group-hover:text-stone-200">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
