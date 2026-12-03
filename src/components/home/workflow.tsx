'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Compass,
  Cpu,
  FileCheck2,
  FlaskConical,
  LineChart,
  Microscope,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'

interface Stage {
  id: string
  title: string
  caption: string
  description: string
  input: string
  execution: string
  output: string
  icon: LucideIcon
}

const stages: Stage[] = [
  {
    id: 'frame',
    title: 'Frame',
    caption: 'Hypothesis & gap',
    description:
      'We clarify the research question, benchmark literature gaps, and lock statistical endpoints before resources are spent.',
    input: 'Research objective & background literature',
    execution: 'Study design matrix, power sizing & control plan',
    output: 'Study design and analysis plan',
    icon: Compass,
  },
  {
    id: 'protocol',
    title: 'Protocol',
    caption: 'Controls & SOPs',
    description:
      'Bench workflows, primer sets, positive/negative controls, and sample handling SOPs are calibrated for repeatability.',
    input: 'Approved study blueprint & specimen specs',
    execution: 'Assay optimization, primer design & QC checkpoints',
    output: 'Bench protocol and assay checklist',
    icon: FlaskConical,
  },
  {
    id: 'assay',
    title: 'Assay',
    caption: 'Bench & sequencing',
    description:
      'Molecular biology assays, qPCR runs, and NGS library preparation generate clean, traceable primary measurements.',
    input: 'Calibrated SOPs & biological samples',
    execution: 'Molecular assays, qPCR / genotyping & NGS prep',
    output: 'Molecular assay and sequencing data',
    icon: Microscope,
  },
  {
    id: 'pipeline',
    title: 'Pipeline',
    caption: 'NGS & statistics',
    description:
      'Reproducible bioinformatics pipelines transform raw reads into alignment metrics, differential expression, and pathways.',
    input: 'Raw sequencing reads & experimental metadata',
    execution: 'FastQC, read mapping, DGE, variants & enrichment',
    output: 'Versioned code & publication-grade tables',
    icon: Cpu,
  },
  {
    id: 'synthesize',
    title: 'Synthesize',
    caption: 'Figures & narrative',
    description:
      'Statistical outcomes are interpreted in biological context and formatted into high-resolution vector figures and drafts.',
    input: 'Verified analytical tables & biological findings',
    execution: 'Mechanism synthesis, publication-ready figures & drafting',
    output: 'Manuscript or thesis draft',
    icon: LineChart,
  },
  {
    id: 'publish',
    title: 'Prepare to submit',
    caption: 'Review & defense support',
    description:
      'We support journal submission, peer-review responses, and mock viva preparation as needed.',
    input: 'Completed manuscript, thesis or grant dossier',
    execution: 'Peer-review response strategy & defense coaching',
    output: 'Submission and viva preparation support',
    icon: FileCheck2,
  },
]

export function Workflow() {
  const [activeId, setActiveId] = useState<string>('frame')

  const activeStage = stages.find((s) => s.id === activeId) ?? stages[0]

  return (
    <section id="process" className="relative overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-surface opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000,transparent_78%)]" />
        <div className="absolute left-1/2 top-0 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.09] blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <Reveal>
            <p className="section-label-dark">How SciX works</p>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem]">
              Connected science,
              <br className="hidden sm:block" /> never a fragmented handoff.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-lg leading-7 text-slate-300/90 lg:pb-2">
              Experimental design informs bench assays; bench data feeds bioinformatics; and
              computational findings are authored directly into figures, theses, and peer-reviewed
              manuscripts — with every handoff documented.
            </p>
          </Reveal>
        </div>

        {/* Select a stage to see its inputs, work and example deliverable. */}
        <div
          className="relative mt-16"
        >
          <div
            aria-hidden
            className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent lg:hidden"
          />
          <svg
            aria-hidden
            viewBox="0 0 1200 4"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 top-[2.15rem] hidden h-1 w-full lg:block"
          >
            <line x1="60" y1="2" x2="1140" y2="2" stroke="#164e63" strokeWidth="1.5" />
              <line x1="60" y1="2" x2="1140" y2="2" stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="1.5" />
          </svg>

          <div className="grid gap-y-8 lg:grid-cols-6 lg:gap-x-4">
            {stages.map((stage, index) => {
              const isActive = stage.id === activeId
              return (
                <Reveal key={stage.id} delay={index * 70} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(stage.id)
                    }}
                    className={cn(
                      'group flex w-full gap-5 rounded-2xl p-2 text-left transition-all lg:block lg:p-3',
                      isActive
                        ? 'bg-white/[0.04] ring-1 ring-inset ring-cyan-300/30'
                        : 'hover:bg-white/[0.02]'
                    )}
                  >
                    <div
                      className={cn(
                        'relative flex h-[4.2rem] w-[4.2rem] flex-none items-center justify-center rounded-full border transition-all duration-500',
                        isActive
                          ? 'border-cyan-300/70 bg-cyan-400/15 shadow-glow-cyan'
                          : 'border-cyan-300/20 bg-ink-900 group-hover:border-cyan-300/45'
                      )}
                    >
                      {isActive && (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 rounded-full border border-cyan-300/35"
                        />
                      )}
                      <stage.icon
                        className={cn(
                          'h-5 w-5',
                          isActive ? 'text-cyan-200' : 'text-cyan-400/80'
                        )}
                      />
                    </div>
                    <div className="lg:mt-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cyan-400/80">
                        {stage.caption}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold text-white">{stage.title}</h3>
                      <p className="mt-2 text-[0.84rem] leading-6 text-slate-400">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>

          {/* Selected stage details */}
          <div className="mt-8 grid gap-4 rounded-2xl border border-cyan-300/20 bg-ink-900/90 p-5 sm:grid-cols-3 sm:items-center sm:p-6">
            <div>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cyan-400/80">
                Stage input · {activeStage.title}
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-200">{activeStage.input}</p>
            </div>
            <div className="border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cyan-400/80">
                SciX execution
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{activeStage.execution}</p>
            </div>
            <div className="border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cyan-300">
                Example deliverable
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-cyan-200">
                <ArrowRight className="h-4 w-4 flex-none text-cyan-400" />
                {activeStage.output}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
