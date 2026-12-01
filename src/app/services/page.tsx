import { Metadata } from 'next'
import { Services } from '@/components/home/services'
import { Partners } from '@/components/home/partners'
import { Advantages } from '@/components/home/advantages'
import { CTA } from '@/components/home/cta'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore SciX Solutions\' core capabilities: experimental design, molecular biology, sequencing analysis, bioinformatics, academic research support, scientific writing, diagnostic optimization, and grant structuring.',
}

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 bg-secondary-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-4">Our Services</h1>
          <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
            Complete end-to-end solutions from benchtop to publication. Each service is delivered with scientific integrity,
            transparent methodologies, and multi-stage quality review.
          </p>
        </div>
      </section>
      <Services />
      <Partners />
      <Advantages />
      <CTA />
    </>
  )
}