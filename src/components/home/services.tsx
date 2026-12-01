'use client'

import { ArrowRight, Microscope, Dna, Database, FileText, GraduationCap, PenTool, FlaskConical, Award } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const services = [
  {
    id: 'experimental-design',
    icon: Microscope,
    title: 'Experimental Design & Protocol Setup',
    description: 'Rigorous biological hypotheses, positive/negative controls, and assay formulation tailored to your research objectives.',
    features: ['Hypothesis formulation', 'Control design', 'Assay optimization', 'Protocol documentation'],
  },
  {
    id: 'molecular-biology',
    icon: Dna,
    title: 'Molecular Biology & Genetics Assays',
    description: 'Biomolecule isolation, PCR/qPCR profiling, genotyping, primer design, and comprehensive genetic analysis.',
    features: ['DNA/RNA extraction', 'PCR & qPCR', 'Genotyping', 'Primer design'],
  },
  {
    id: 'sequencing',
    icon: Database,
    title: 'Sequencing Coordination & Analysis',
    description: 'NGS data downstream analysis, RNA-Seq, Whole-Exome, and targeted sequencing workflows with expert interpretation.',
    features: ['NGS data analysis', 'RNA-Seq', 'Whole-Exome', 'Targeted sequencing'],
  },
  {
    id: 'bioinformatics',
    icon: FileText,
    title: 'Bioinformatics & Pipelines',
    description: 'Quality control, read alignment, differential gene expression (DGE), variant annotation, and pathway enrichment.',
    features: ['QC & alignment', 'DGE analysis', 'Variant annotation', 'Pathway enrichment'],
  },
  {
    id: 'academic-research',
    icon: GraduationCap,
    title: 'Academic Research & Dissertation Support',
    description: 'Study conceptualization, literature mapping, methodological standardization, and dissertation/thesis drafting.',
    features: ['Research gap analysis', 'Literature mapping', 'Thesis drafting', 'Mock viva defense'],
  },
  {
    id: 'scientific-writing',
    icon: PenTool,
    title: 'Scientific Writing & Publication',
    description: 'Original empirical manuscripts, systematic reviews, meta-analyses, and peer-review response strategies.',
    features: ['Manuscript authoring', 'Systematic reviews', 'Meta-analyses', 'Reviewer responses'],
  },
  {
    id: 'diagnostic',
    icon: FlaskConical,
    title: 'Diagnostic Assay Optimization',
    description: 'Validation protocols, analytical sensitivity/specificity testing, SOPs, and automated data pipelines.',
    features: ['Assay validation', 'Sensitivity testing', 'SOP development', 'Pipeline automation'],
  },
  {
    id: 'grant-structuring',
    icon: Award,
    title: 'Grant Technical Structuring',
    description: 'Non-dilutive grant drafting, project milestone planning, commercialization plans, and regulatory validation.',
    features: ['Grant drafting', 'Milestone planning', 'Commercialization', 'Regulatory filings'],
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Our Core Capabilities & Service Verticals
          </h2>
          <p className="text-lg text-secondary-600">
            Complete end-to-end solutions from benchtop to publication. Each service is delivered with scientific integrity,
            transparent methodologies, and multi-stage quality review.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <article
              key={service.id}
              className="group relative"
            >
              <Card className="h-full border-secondary-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
                <div className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">{service.title}</h3>
                  <p className="text-secondary-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-secondary-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:bg-primary-50 group-hover:border-primary-300 group-hover:text-primary-700 transition-colors">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}