'use client'

import { User, Stethoscope, Building2, FlaskConical, Rocket, GraduationCap } from 'lucide-react'
import { Card } from '@/components/ui/card'

const partners = [
  {
    icon: User,
    title: 'Graduate Students & Scholars',
    description: 'Full-time & part-time candidates needing experimental validation, bioinformatics pipelines, thesis chapters, and Scopus publications.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Stethoscope,
    title: 'Medical Practitioners',
    description: 'Clinicians needing time-efficient research documentation, clinical protocols, case reports, and manuscript development.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Building2,
    title: 'University Professors',
    description: 'Faculty requiring high-throughput computational analytics, grant structuring, and publication-ready drafting.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: FlaskConical,
    title: 'Testing Centers & Labs',
    description: 'Centers requiring molecular assay validation, secondary genomic data analysis, pipeline automation, and SOPs.',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Rocket,
    title: 'Emerging Ventures & Startups',
    description: 'Biotech ventures seeking outsourced R&D acceleration, proof-of-concept testing, white papers, and technical dossiers.',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: GraduationCap,
    title: 'Early-Career Researchers',
    description: 'Scholars requiring foundational project mentorship, laboratory methodology guidance, dissertation writing, and formatting.',
    color: 'bg-teal-100 text-teal-600',
  },
]

export function Partners() {
  return (
    <section id="partners" className="py-20 sm:py-32 bg-secondary-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Who We Partner With
          </h2>
          <p className="text-lg text-secondary-600">
            Our expertise serves a diverse scientific community. Whether you're a student, clinician, professor, or entrepreneur,
            we tailor our support to your specific research needs and career stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, index) => (
            <Card key={index} className="border-secondary-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
              <div className="p-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${partner.color} mb-4`}>
                  <partner.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">{partner.title}</h3>
                <p className="text-secondary-600">{partner.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}