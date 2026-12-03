import {
  Award,
  CheckCircle2,
  Database,
  Dna,
  FlaskConical,
  GraduationCap,
  Microscope,
  PenLine,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

const talents = [
  {
    discipline: 'Experimental & Molecular Biologists',
    badge: 'Wet-Lab Bench',
    description:
      'Designs controlled protocols and executes molecular assays , DNA/RNA isolation, primer validation, PCR/qPCR profiling, and genotyping with verifiable repeatability.',
    icon: Dna,
    tags: ['Study Design', 'DNA / RNA Isolation', 'PCR & qPCR', 'Primer Design'],
  },
  {
    discipline: 'Sequencing & NGS Pipeline Engineers',
    badge: 'Genomics Core',
    description:
      'Coordinates next-generation sequencing workflows and processes RNA-Seq, Whole-Exome, and targeted panels from raw FastQ QC to clean aligned matrices.',
    icon: Database,
    tags: ['RNA-Seq', 'Whole-Exome', 'Targeted Panels', 'FastQC & Alignment'],
  },
  {
    discipline: 'Bioinformatics & Biostatistics Analysts',
    badge: 'Dry-Lab Modeling',
    description:
      'Transforms complex biological cohorts into interpretable evidence , differential gene expression, variant annotation, pathway enrichment, and statistical power checks.',
    icon: Microscope,
    tags: ['DGE Analysis', 'Variant Annotation', 'Pathway Enrichment', 'Biostatistics'],
  },
  {
    discipline: 'Diagnostic & Assay Validation Scientists',
    badge: 'Assay QC',
    description:
      'Establishes analytical sensitivity, specificity, limit-of-detection benchmarks, audit-ready SOPs, and automated diagnostic evaluation pipelines.',
    icon: FlaskConical,
    tags: ['Sensitivity Testing', 'Specificity QC', 'SOP Authoring', 'Automation'],
  },
  {
    discipline: 'Academic Mentors & Dissertation Advisors',
    badge: 'Scholar Support',
    description:
      'Guides graduate scholars and clinicians through research gap mapping, methodological standardization, thesis chapter structuring, and mock viva defense.',
    icon: GraduationCap,
    tags: ['Gap Mapping', 'Literature Synthesis', 'Thesis Drafting', 'Mock Viva'],
  },
  {
    discipline: 'Scientific Writers & Grant Strategists',
    badge: 'Editorial & Grants',
    description:
      'Authors publication-grade empirical manuscripts, PRISMA systematic reviews, meta-analyses, journal rebuttal letters, and non-dilutive grant proposals.',
    icon: PenLine,
    tags: ['Manuscripts', 'Systematic Reviews', 'Peer Rebuttals', 'Grant Structuring'],
  },
]

export function Talents() {
  return (
    <section
      id="talents"
      className="relative overflow-hidden bg-[#f6fcfd] py-24 sm:py-32 dark:bg-ink-900"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-surface-light opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_40%_20%,#000,transparent_72%)] dark:opacity-25" />
        <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-stone-300/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <Reveal>
            <p className="section-label">Our talents</p>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-secondary-950 sm:text-[2.6rem] dark:text-white">
              Multidisciplinary specialists.
              <br />
              <span className="text-gradient-deep">One accountable team.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-xl leading-7 text-secondary-600 lg:pb-2 dark:text-slate-300">
              Every SciX engagement is led directly by practising scientists across wet-lab
              biology, sequencing analytics, and peer-reviewed communication , ensuring bench
              protocols and published narratives reinforce one another.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {talents.map((talent, index) => (
            <Reveal
              key={talent.discipline}
              as="article"
              delay={(index % 3) * 90}
              className="group card-hover relative flex flex-col overflow-hidden rounded-2xl border border-stone-950/10 bg-white p-6 hover:border-stone-600/35 hover:shadow-[0_30px_60px_-40px_rgba(8,51,68,0.55)] dark:border-white/10 dark:bg-ink-950/90 dark:hover:border-stone-400/35"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-stone-500/55 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="flex items-start justify-between gap-3">
                <div className="rounded-[0.95rem] bg-gradient-to-br from-stone-500/80 via-stone-400/70 to-teal-500/70 p-[1.5px] transition-transform duration-500 group-hover:-translate-y-0.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[0.9rem] bg-white dark:bg-ink-900">
                    <talent.icon className="h-5 w-5 text-stone-800 dark:text-stone-300" />
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-600/15 bg-stone-50/75 px-2.5 py-1 font-mono text-[0.58rem] font-medium uppercase tracking-[0.14em] text-stone-800 dark:border-stone-400/25 dark:bg-stone-400/10 dark:text-stone-300">
                  <span className="h-1 w-1 rounded-full bg-stone-500 transition-transform duration-300 group-hover:scale-150" />
                  {talent.badge}
                </span>
              </div>

              <h3 className="mt-6 text-[1.06rem] font-semibold leading-snug tracking-tight text-secondary-950 dark:text-white">
                {talent.discipline}
              </h3>
              <p className="mt-2.5 flex-1 text-[0.87rem] leading-6 text-secondary-600 dark:text-slate-300">
                {talent.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-secondary-100 pt-4 dark:border-white/10">
                {talent.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Animated Dual-Review Banner */}
        <Reveal delay={80} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-stone-950/10 bg-white/85 px-6 py-5 shadow-sm lg:flex-row lg:items-center dark:border-stone-400/20 dark:bg-ink-950/80">
            <div className="flex items-start gap-3.5 sm:items-center">
              <span className="icon-tile-light h-10 w-10 flex-none">
                <Award className="h-5 w-5" />
              </span>
              <p className="text-sm leading-6 text-secondary-600 dark:text-slate-300">
                <span className="font-semibold text-secondary-950 dark:text-white">
                  Multi-stage scientific sign-off comes standard.
                </span>{' '}
                Every dataset, protocol, and manuscript is cross-checked by a lead specialist and
                an independent senior reviewer prior to delivery.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.13em]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-50 px-3 py-1.5 text-stone-800 ring-1 ring-inset ring-stone-600/15 dark:bg-stone-400/10 dark:text-stone-200 dark:ring-stone-400/25">
                <span className="h-1.5 w-1.5 rounded-full bg-stone-500" />
                Lead Specialist
              </span>
              <span className="text-stone-600 dark:text-stone-400" aria-hidden>
                →
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-50 px-3 py-1.5 text-stone-800 ring-1 ring-inset ring-stone-600/15 dark:bg-stone-400/10 dark:text-stone-200 dark:ring-stone-400/25">
                <CheckCircle2 className="h-3.5 w-3.5 text-stone-600 dark:text-stone-300" />
                Peer-Verified Delivery
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
