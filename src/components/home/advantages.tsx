'use client'

import { Shield, RefreshCw, FlaskConical, Layers, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'

const advantages = [
  {
    icon: Shield,
    title: 'Absolute Data Confidentiality',
    description: 'Strict NDA protocols ensure your proprietary data, unpublished results, and intellectual property remain completely secure throughout our engagement.',
    number: '01',
  },
  {
    icon: RefreshCw,
    title: 'Transparent & Reproducible Methodologies',
    description: 'Every analysis pipeline, experimental protocol, and computational workflow is fully documented and reproducible, enabling independent verification.',
    number: '02',
  },
  {
    icon: FlaskConical,
    title: 'Authentic Research Integrity',
    description: 'We adhere to the highest standards of scientific ethics — no data fabrication, selective reporting, or questionable research practices.',
    number: '03',
  },
  {
    icon: Layers,
    title: 'Multi-Stage Quality Review',
    description: 'Each deliverable undergoes technical review, scientific validation, and editorial polishing before delivery, ensuring publication-ready quality.',
    number: '04',
  },
]

const engagementSteps = [
  {
    step: '01',
    title: 'Technical Discovery & Scope Formulation',
    description: 'Deep-dive consultation to understand your research goals, data landscape, and publication targets. We define clear milestones and success criteria.',
  },
  {
    step: '02',
    title: 'Wet-Lab Protocol Execution & Assay Setup',
    description: 'Rigorous experimental design with proper controls, optimized protocols, and quality checkpoints. Molecular biology and genetics assays performed to specification.',
  },
  {
    step: '03',
    title: 'Computational Ingestion & Bioinformatics Processing',
    description: 'High-throughput data processing through containerized, reproducible pipelines. QC, alignment, differential expression, variant calling, and pathway analysis.',
  },
  {
    step: '04',
    title: 'Scientific Documentation, Interpretation & Synthesis',
    description: 'Publication-grade figures, mechanism synthesis, manuscript drafting, and thesis chapter authoring. Every deliverable includes explanatory debriefing.',
  },
  {
    step: '05',
    title: 'Peer Validation, Revisions & Submission Defense',
    description: 'Journal formatting, submission management, point-by-point reviewer responses, and mock defense preparation for thesis viva or journal rebuttal.',
  },
]

export function Advantages() {
  return (
    <section id="advantages" className="py-20 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Key Advantages for SciX Partners
          </h2>
          <p className="text-lg text-secondary-600">
            Four pillars that define our commitment to scientific excellence and client success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {advantages.map((advantage, index) => (
            <Card key={index} className="relative border-secondary-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 text-6xl font-bold text-primary-100 font-display">
                {advantage.number}
              </div>
              <div className="p-6 relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 mb-4">
                  <advantage.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">{advantage.title}</h3>
                <p className="text-secondary-600">{advantage.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="border-t border-secondary-200 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
              End-to-End Engagement Lifecycle
            </h2>
            <p className="text-lg text-secondary-600">
              A seamless five-phase process bridging wet lab, bioinformatics, and scientific writing —
              designed to cut thesis and publication timelines by more than 50%.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-secondary-200" />
            <div className="space-y-12">
              {engagementSteps.map((step, index) => (
                <div key={index} className="relative flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-lg z-10 border-4 border-white shadow-lg">
                    {step.step}
                  </div>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pl-20' : 'md:pr-20 md:ml-auto text-right'}`}>
                    <div className="p-6 bg-secondary-50 rounded-xl border border-secondary-200">
                      <h3 className="text-lg font-semibold text-secondary-900 mb-2">{step.title}</h3>
                      <p className="text-secondary-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}