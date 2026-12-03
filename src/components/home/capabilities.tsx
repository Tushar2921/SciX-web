import Link from 'next/link'
import { ArrowRight, Check, FileSpreadsheet, FlaskConical } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

const studios = [
  {
    name: 'Wet-Lab & Diagnostic Studio',
    tagline: 'Hypothesis to validated assay',
    icon: FlaskConical,
    description:
      'Sound research begins with airtight controls and calibrated protocols. We design experimental matrices, guide DNA/RNA isolation and PCR/qPCR assays, and validate diagnostic sensitivity and specificity so every bench measurement holds up.',
    points: [
      'Experimental study design with positive and negative controls',
      'Molecular biology, primer validation, PCR/qPCR & genotyping',
      'Diagnostic assay validation, limit-of-detection & sensitivity testing',
      'Standard operating procedures (SOPs) ready for audit and scale',
    ],
    tools: ['Study Design', 'PCR / qPCR', 'Primer Validation', 'Assay QC', 'SOPs'],
  },
  {
    name: 'Bioinformatics & Publishing Studio',
    tagline: 'Raw sequencing to peer-reviewed paper',
    icon: FileSpreadsheet,
    description:
      'Once data leaves the sequencer, clarity depends on reproducible computation and persuasive scientific writing. We process NGS cohorts, model differential expression and pathways, and author manuscripts, theses, and grants built for peer review.',
    points: [
      'RNA-Seq, Whole-Exome and targeted NGS alignment & QC',
      'Differential gene expression, variant annotation & pathway enrichment',
      'Manuscript drafting, PRISMA systematic reviews & meta-analyses',
      'Dissertation structuring, mock viva defense & grant proposals',
    ],
    tools: ['RNA-Seq / WES', 'DGE & Pathways', 'PRISMA Reviews', 'Manuscripts', 'Grants'],
  },
]

function WetLabStudioVisual() {
  return (
    <svg viewBox="0 0 320 130" className="h-[7.5rem] w-full" fill="none" aria-hidden>
      <path d="M26 16v94M26 110h272" stroke="#0e7490" strokeOpacity="0.18" strokeWidth="1" />
      <path d="M26 68h272" stroke="#0891b2" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 5" />
      <text x="32" y="62" fontFamily="ui-monospace, monospace" fontSize="7" fill="#0e7490" opacity="0.7">
        Sensitivity &amp; Ct Threshold
      </text>
      {/* Sigmoid amplification trace */}
      <path
        d="M28 106c58-1 88-3 112-14 24-12 36-46 58-64 18-14 42-16 100-17"
        stroke="#06b6d4"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="1"
      />
      {/* ROC diagnostic validation dashed trace */}
      <path
        d="M28 106c18-48 44-76 92-88 44-10 108-11 178-11"
        stroke="#0e7490"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      <circle cx="174" cy="68" r="5" fill="#ecfeff" stroke="#0891b2" strokeWidth="1.5" />
      <circle cx="174" cy="68" r="8" stroke="#22d3ee" strokeOpacity="0.35" />
      <text x="192" y="124" fontFamily="ui-monospace, monospace" fontSize="7" fill="#0e7490" opacity="0.6">
        illustrative assay signal
      </text>
    </svg>
  )
}

function DryLabStudioVisual() {
  const coverage = [24, 42, 68, 52, 84, 96, 62, 44, 72, 90, 56, 36]
  return (
    <svg viewBox="0 0 320 130" className="h-[7.5rem] w-full" fill="none" aria-hidden>
      {/* Left: sequencing coverage bars */}
      <text x="24" y="20" fontFamily="ui-monospace, monospace" fontSize="7" fill="#0e7490" opacity="0.65">
        NGS PIPELINE → MANUSCRIPT FIGURE
      </text>
      {coverage.map((h, i) => (
        <rect
          key={i}
          x={24 + i * 11}
          y={104 - h * 0.68}
          width="7"
          height={h * 0.68}
          rx="2.5"
          fill="#22d3ee"
          fillOpacity={0.35 + (i % 3) * 0.22}
          style={{ animationDelay: `${i * 180}ms` }}
        />
      ))}
      {/* Connecting signal bridge */}
      <path
        d="M162 68h36"
        stroke="#0891b2"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M194 64l5 4-5 4" stroke="#0891b2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right: structured manuscript & figure card */}
      <rect x="208" y="30" width="90" height="78" rx="10" fill="#ffffff" stroke="#0e7490" strokeOpacity="0.22" />
      <rect x="218" y="40" width="44" height="5" rx="2.5" fill="#0891b2" fillOpacity="0.7" />
      <rect x="218" y="51" width="70" height="3.5" rx="1.75" fill="#0e7490" fillOpacity="0.2" />
      <rect x="218" y="59" width="60" height="3.5" rx="1.75" fill="#0e7490" fillOpacity="0.2" />
      <path d="M218 94l14-12 12 8 18-16 18 10" stroke="#06b6d4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="208" y="124" fontFamily="ui-monospace, monospace" fontSize="7" fill="#0e7490" opacity="0.6">
        publication-ready synthesis
      </text>
    </svg>
  )
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[#f6fcfd] py-24 sm:py-32 dark:bg-ink-900"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-surface-light opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000,transparent_72%)] dark:opacity-25" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-stone-300/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <Reveal>
            <p className="section-label">Integrated architecture</p>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-secondary-950 sm:text-[2.6rem] dark:text-white">
              Benchtop precision.
              <br />
              <span className="text-gradient-deep">Publication clarity.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-xl leading-7 text-secondary-600 lg:pb-2 dark:text-slate-300">
              Our practice pairs hands-on wet-lab methodology with reproducible computational
              pipelines and editorial rigor. Whether you need a single diagnostic protocol or full
              bench-to-journal execution, both studios operate under one roof.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {studios.map((studio, index) => (
            <Reveal
              key={studio.name}
              as="article"
              delay={index * 120}
              className="group card-hover relative flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-950/10 bg-white/95 p-2 shadow-[0_36px_70px_-60px_rgba(8,51,68,0.85)] hover:border-stone-600/35 hover:shadow-glow-soft dark:border-stone-300/15 dark:bg-ink-950/90"
            >
              <div className="relative overflow-hidden rounded-[1.4rem] border border-stone-950/[0.06] bg-gradient-to-br from-stone-50/90 via-white to-stone-50/30 px-5 pt-5 dark:border-stone-300/10 dark:from-ink-800/80 dark:via-ink-900 dark:to-ink-950">
                <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.18em] text-stone-800/75 dark:text-stone-300/80">
                  <span>{studio.tagline}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-stone-500/75 transition-transform duration-500 group-hover:scale-150" />
                </div>
                <div className="mt-2">
                  {index === 0 ? <WetLabStudioVisual /> : <DryLabStudioVisual />}
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-7 pt-7 sm:px-7">
                <div className="flex items-center gap-3.5">
                  <span className="icon-tile-light h-11 w-11 transition-colors duration-500 group-hover:border-stone-600/40 group-hover:bg-stone-50">
                    <studio.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-secondary-950 dark:text-white">
                    {studio.name}
                  </h3>
                </div>

                <p className="mt-5 text-[0.95rem] leading-7 text-secondary-600 dark:text-slate-300">
                  {studio.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {studio.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[0.9rem] leading-6 text-secondary-700 dark:text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-stone-50 text-stone-700 ring-1 ring-inset ring-stone-600/15 dark:bg-stone-400/10 dark:text-stone-300 dark:ring-stone-400/25">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {studio.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <div className="hairline-light h-px w-full opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-stone-800 transition-colors hover:text-stone-600 dark:text-stone-300 dark:hover:text-stone-200"
                  >
                    See all service verticals
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
