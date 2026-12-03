'use client'

import { useState } from 'react'
import { ArrowRight, Compass, Cpu, FileCheck2, FlaskConical, LineChart, Microscope, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'

interface Stage { id: string; title: string; caption: string; description: string; input: string; execution: string; output: string; icon: LucideIcon }
const stages: Stage[] = [
  { id: 'frame', title: 'Frame', caption: 'Question & gap', description: 'Clarify the research question and define what a useful answer needs to show.', input: 'Research objective and background', execution: 'Literature gap, study design and endpoints', output: 'A focused study plan', icon: Compass },
  { id: 'protocol', title: 'Plan', caption: 'Methods & controls', description: 'Set up practical protocols, controls and checkpoints before the lab work begins.', input: 'Study blueprint and sample details', execution: 'Assay planning, controls and QC steps', output: 'A repeatable protocol', icon: FlaskConical },
  { id: 'assay', title: 'Measure', caption: 'Molecular work', description: 'Generate traceable measurements with molecular assays and clear quality checks.', input: 'Samples and agreed protocol', execution: 'Molecular assays, qPCR and sequencing prep', output: 'Quality checked data', icon: Microscope },
  { id: 'pipeline', title: 'Analyze', caption: 'Data & statistics', description: 'Use reproducible analysis to turn raw data into results that can be reviewed.', input: 'Raw reads and project metadata', execution: 'QC, alignment, statistics and interpretation', output: 'Reproducible results', icon: Cpu },
  { id: 'synthesize', title: 'Explain', caption: 'Figures & narrative', description: 'Place the results in scientific context and make the findings easier to communicate.', input: 'Verified analysis and findings', execution: 'Figures, interpretation and scientific writing', output: 'A clear research story', icon: LineChart },
  { id: 'publish', title: 'Share', caption: 'Review & submission', description: 'Prepare the work for a thesis, journal submission, grant or research presentation.', input: 'Manuscript, thesis or grant draft', execution: 'Review support and submission preparation', output: 'A confident next step', icon: FileCheck2 },
]

export function Workflow() {
  const [activeId, setActiveId] = useState('frame')
  const activeStage = stages.find((stage) => stage.id === activeId) ?? stages[0]
  return <section id="process" className="relative overflow-hidden bg-[#272c27] py-24 text-[#f2f0e8] sm:py-32">
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#c9c4ad 1px, transparent 1px)', backgroundSize: '30px 30px', maskImage: 'linear-gradient(90deg, transparent, black, transparent)' }} />
    <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_.85fr] lg:items-end"><Reveal><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#c8c2ab]">How SciX works</p><h2 className="mt-5 max-w-xl font-serif text-4xl font-normal leading-tight sm:text-5xl">Good research moves forward, one clear step at a time.</h2></Reveal><Reveal delay={100}><p className="max-w-lg leading-7 text-[#c5c7bd] lg:pb-2">Research can stall when design, lab work, analysis and writing sit in separate silos. Explore the steps to see what comes in, what we do, and what you can take forward.</p></Reveal></div>
      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">{stages.map((stage, index) => { const selected = activeId === stage.id; return <Reveal key={stage.id} delay={index * 50}><button type="button" onMouseEnter={() => setActiveId(stage.id)} onFocus={() => setActiveId(stage.id)} onClick={() => setActiveId(stage.id)} aria-pressed={selected} className={cn('group w-full rounded-2xl border p-4 text-left transition-all duration-300', selected ? 'border-[#c8c2ab]/55 bg-[#d9d4c2]/10' : 'border-white/10 bg-white/[.025] hover:border-white/25')}><span className={cn('flex h-10 w-10 items-center justify-center rounded-full border', selected ? 'border-[#d5ceb5]/60 bg-[#d5ceb5]/15 text-[#e0dac6]' : 'border-white/15 text-[#c1c3b9]')}><stage.icon className="h-4 w-4"/></span><p className="mt-5 text-[10px] uppercase tracking-[.14em] text-[#bcb8a5]">{stage.caption}</p><h3 className="mt-1 text-lg font-medium">{stage.title}</h3><p className="mt-2 text-xs leading-5 text-[#b8bbb1]">{stage.description}</p></button></Reveal> })}</div>
      <div className="mt-5 grid gap-4 rounded-2xl border border-white/10 bg-[#202520] p-5 sm:grid-cols-3 sm:p-7"><div><p className="text-[10px] uppercase tracking-[.16em] text-[#bcb8a5]">Starting point</p><p className="mt-2 text-sm text-[#e3e1d8]">{activeStage.input}</p></div><div className="border-t border-white/10 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"><p className="text-[10px] uppercase tracking-[.16em] text-[#bcb8a5]">What we do</p><p className="mt-2 text-sm text-[#e3e1d8]">{activeStage.execution}</p></div><div className="border-t border-white/10 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"><p className="text-[10px] uppercase tracking-[.16em] text-[#bcb8a5]">Useful outcome</p><p className="mt-2 flex items-center gap-2 text-sm font-medium text-[#e4ddc6]"><ArrowRight className="h-4 w-4"/>{activeStage.output}</p></div></div>
    </div>
  </section>
}
