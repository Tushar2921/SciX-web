'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Database,
  Dna,
  FileText,
  FlaskConical,
  GraduationCap,
  Microscope,
  PenTool,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'

type ServiceTrack = 'all' | 'wetlab' | 'drylab' | 'publishing'

interface ServiceItem {
  id: string
  track: Exclude<ServiceTrack, 'all'>
  domainLabel: string
  icon: LucideIcon
  title: string
  description: string
  deliverables: string[]
  visualType:
    | 'controls'
    | 'helix'
    | 'chromatogram'
    | 'pipeline'
    | 'citation'
    | 'manuscript'
    | 'roc'
    | 'milestone'
}

const services: ServiceItem[] = [
  {
    id: 'experimental-design',
    track: 'wetlab',
    domainLabel: 'Wet Lab · Design',
    icon: Microscope,
    title: 'Experimental Design & Protocol Setup',
    description:
      'Rigorous biological hypotheses, positive/negative control matrices, sample-size framing, and workable lab protocols.',
    deliverables: ['Hypothesis framing', 'Control architecture', 'Reproducible SOPs'],
    visualType: 'controls',
  },
  {
    id: 'molecular-biology',
    track: 'wetlab',
    domainLabel: 'Wet Lab · Genetics',
    icon: Dna,
    title: 'Molecular Biology & Genetics Assays',
    description:
      'Biomolecule isolation, primer validation, PCR and qPCR profiling, genotyping, and targeted genetic assay execution.',
    deliverables: ['DNA/RNA extraction', 'PCR & qPCR profiling', 'Primer validation'],
    visualType: 'helix',
  },
  {
    id: 'sequencing',
    track: 'drylab',
    domainLabel: 'Genomics · NGS',
    icon: Database,
    title: 'Sequencing Coordination & Analysis',
    description:
      'End-to-end NGS study coordination and downstream processing across RNA-Seq, Whole-Exome, and targeted sequencing.',
    deliverables: ['RNA-Seq cohorts', 'Whole-Exome analysis', 'Targeted panels'],
    visualType: 'chromatogram',
  },
  {
    id: 'bioinformatics',
    track: 'drylab',
    domainLabel: 'Dry Lab · Pipelines',
    icon: FileText,
    title: 'Bioinformatics & Pipelines',
    description:
      'Quality control, read alignment, differential gene expression (DGE), variant annotation, and pathway enrichment modeling.',
    deliverables: ['QC & read alignment', 'DGE & variant calls', 'Pathway synthesis'],
    visualType: 'pipeline',
  },
  {
    id: 'academic-research',
    track: 'publishing',
    domainLabel: 'Academia · Mentorship',
    icon: GraduationCap,
    title: 'Academic Research & Dissertation Support',
    description:
      'Research gap mapping, methodological standardization, thesis chapter structuring, and guided mock viva defense prep.',
    deliverables: ['Gap & lit mapping', 'Thesis authoring', 'Mock viva defense'],
    visualType: 'citation',
  },
  {
    id: 'scientific-writing',
    track: 'publishing',
    domainLabel: 'Publishing · Editorial',
    icon: PenTool,
    title: 'Scientific Writing & Publication',
    description:
      'Original empirical manuscripts, PRISMA systematic reviews, meta-analyses, journal-ready figures, and reviewer rebuttals.',
    deliverables: ['Empirical manuscripts', 'Systematic reviews', 'Reviewer responses'],
    visualType: 'manuscript',
  },
  {
    id: 'diagnostic',
    track: 'wetlab',
    domainLabel: 'Diagnostics · Validation',
    icon: FlaskConical,
    title: 'Diagnostic Assay Optimization',
    description:
      'Analytical sensitivity and specificity benchmarking, assay validation plans, SOP documentation, and pipeline automation.',
    deliverables: ['Sensitivity & specificity', 'Validation protocols', 'Automated QC'],
    visualType: 'roc',
  },
  {
    id: 'grant-structuring',
    track: 'publishing',
    domainLabel: 'Funding · Strategy',
    icon: Award,
    title: 'Grant & Technical Structuring',
    description:
      'Non-dilutive grant proposal drafting, technical milestone timelines, commercialization plans, and regulatory dossiers.',
    deliverables: ['Technical proposals', 'Milestone roadmaps', 'Regulatory dossiers'],
    visualType: 'milestone',
  },
]

const trackTabs: { id: ServiceTrack; label: string }[] = [
  { id: 'all', label: 'All verticals' },
  { id: 'wetlab', label: 'Wet-lab & diagnostics' },
  { id: 'drylab', label: 'Sequencing & bioinformatics' },
  { id: 'publishing', label: 'Academic & publishing' },
]

function ServiceMicroVisual({ type }: { type: ServiceItem['visualType'] }) {
  switch (type) {
    case 'controls':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <rect x="8" y="20" width="12" height="12" rx="2" className="fill-stone-500/30 transition-all duration-500 group-hover:fill-stone-500/60" />
          <rect x="26" y="12" width="12" height="20" rx="2" className="fill-stone-500/55 transition-all duration-500 group-hover:-translate-y-1 group-hover:fill-stone-400" />
          <rect x="44" y="6" width="12" height="26" rx="2" className="fill-stone-600/80 transition-all duration-500 group-hover:fill-stone-400" />
          <path d="M68 18h20M78 10v16" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'helix':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <path
            d="M8 26c14-18 26 18 40 0s26 18 40 0"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-stone-600/75 dark:text-stone-300"
          />
          <path
            d="M8 10c14 18 26-18 40 0s26-18 40 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            className="text-stone-500/65 transition-all duration-700 group-hover:text-stone-400"
          />
          <line x1="28" y1="12" x2="28" y2="24" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="48" y1="12" x2="48" y2="24" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="68" y1="12" x2="68" y2="24" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      )
    case 'chromatogram':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <path
            d="M6 30l10-18 8 18 10-24 10 24 12-16 10 16 10-20 12 20"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-stone-600/80 dark:text-stone-300"
          />
          <circle cx="34" cy="6" r="2.5" className="fill-stone-400" />
          <circle cx="76" cy="10" r="2.2" className="fill-stone-300" />
        </svg>
      )
    case 'pipeline':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <path d="M16 18h64" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.4" strokeDasharray="6 5" />
          <circle cx="16" cy="18" r="5" className="fill-stone-500/25 stroke-stone-600 dark:stroke-stone-300" strokeWidth="1.4" />
          <circle cx="48" cy="18" r="5" className="fill-stone-400/40 stroke-stone-600 dark:stroke-stone-300" strokeWidth="1.4" />
          <circle cx="80" cy="18" r="5" className="fill-stone-500 stroke-stone-600 dark:stroke-stone-200" strokeWidth="1.4" />
        </svg>
      )
    case 'citation':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <path d="M22 26L48 10l26 16M48 10v18" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
          <circle cx="48" cy="10" r="4.5" className="fill-stone-400" />
          <circle cx="22" cy="26" r="3.5" className="fill-stone-600/70 dark:fill-stone-300/70" />
          <circle cx="74" cy="26" r="3.5" className="fill-stone-600/70 dark:fill-stone-300/70" />
          <circle cx="48" cy="28" r="3" className="fill-stone-500/60" />
        </svg>
      )
    case 'manuscript':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <rect x="14" y="6" width="68" height="4" rx="2" className="fill-stone-600/75 dark:fill-stone-300" />
          <rect x="14" y="15" width="52" height="3.5" rx="1.75" className="fill-stone-500/40" />
          <rect x="14" y="23" width="62" height="3.5" rx="1.75" className="fill-stone-500/25" />
          <circle cx="78" cy="24" r="5" className="fill-stone-400/25 stroke-stone-500" strokeWidth="1.2" />
          <path d="M76 24l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="text-stone-700 dark:text-stone-200" />
        </svg>
      )
    case 'roc':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <path d="M16 30L78 6" stroke="currentColor" strokeOpacity="0.22" strokeDasharray="3 3" strokeWidth="1" />
          <path
            d="M16 30C18 14 28 7 78 6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="text-stone-600 dark:text-stone-300"
          />
        </svg>
      )
    case 'milestone':
      return (
        <svg viewBox="0 0 96 36" className="h-8 w-24" fill="none" aria-hidden>
          <rect x="10" y="7" width="38" height="5" rx="2.5" className="fill-stone-600/80 dark:fill-stone-300" />
          <rect x="28" y="16" width="44" height="5" rx="2.5" className="fill-stone-500/60" />
          <rect x="46" y="25" width="40" height="5" rx="2.5" className="fill-stone-400/45" />
        </svg>
      )
  }
}

export function Services() {
  const [activeTrack, setActiveTrack] = useState<ServiceTrack>('all')

  const visibleServices =
    activeTrack === 'all'
      ? services
      : services.filter((service) => service.track === activeTrack)

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-24 sm:py-32 dark:bg-ink-950"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-stone-200/20 blur-[120px] dark:bg-stone-500/[0.06]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="section-label">What we do</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-secondary-950 sm:text-[2.6rem] dark:text-white">
              Core Capabilities &amp; Service Verticals
            </h2>
            <p className="mt-4 text-base leading-7 text-secondary-600 sm:text-lg dark:text-slate-300">
              End-to-end scientific support from benchtop protocol design through computational
              interpretation and peer-reviewed publication.
            </p>
          </Reveal>

          {/* Interactive track filter */}
          <Reveal delay={100}>
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-secondary-200 bg-secondary-50/90 p-1.5 dark:border-white/10 dark:bg-ink-900"
              role="tablist"
              aria-label="Filter service verticals"
            >
              {trackTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === tab.id}
                  onClick={() => setActiveTrack(tab.id)}
                  className={cn(
                    'rounded-xl px-3.5 py-2 text-xs font-semibold transition-all',
                    activeTrack === tab.id
                      ? 'bg-white text-stone-800 shadow-sm ring-1 ring-stone-600/15 dark:bg-stone-400/15 dark:text-stone-200 dark:ring-stone-300/30'
                      : 'text-secondary-600 hover:text-secondary-900 dark:text-slate-400 dark:hover:text-white'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service, index) => (
            <Reveal
              key={service.id}
              as="article"
              id={service.id}
              delay={(index % 4) * 70}
              className="group card-hover relative flex flex-col overflow-hidden rounded-[1.5rem] border border-secondary-200/90 bg-white p-6 hover:border-stone-600/35 hover:shadow-glow-soft dark:border-white/10 dark:bg-ink-900/80 dark:hover:border-stone-400/40"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-stone-500/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Non-numeric visual anchor: Domain icon + bespoke animated micro-diagram */}
              <div className="flex items-center justify-between gap-3">
                <span className="icon-tile-light h-11 w-11 transition-transform duration-500 group-hover:-translate-y-0.5">
                  <service.icon className="h-5 w-5" />
                </span>
                <ServiceMicroVisual type={service.visualType} />
              </div>

              <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-stone-600/15 bg-stone-50/75 px-2.5 py-0.5 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-stone-800 dark:border-stone-400/20 dark:bg-stone-400/10 dark:text-stone-300">
                <span className="h-1 w-1 rounded-full bg-stone-500" />
                {service.domainLabel}
              </span>

              <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-secondary-950 dark:text-white">
                {service.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-6 text-secondary-600 dark:text-slate-300">
                {service.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-secondary-100 pt-4 dark:border-white/10">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-secondary-50 px-2 py-1 text-[0.68rem] font-medium text-secondary-700 ring-1 ring-inset ring-secondary-200/70 dark:bg-white/[0.04] dark:text-slate-300 dark:ring-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href="/book-demo"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-700 transition-colors hover:text-stone-600 dark:text-stone-300 dark:hover:text-stone-200"
              >
                Scope this vertical
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
