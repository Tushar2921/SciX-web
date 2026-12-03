import Image from 'next/image'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

const partners = [
  {
    name: 'JSS Academy of Higher Education & Research',
    short: 'JSSAHER',
    location: 'Mysuru, Karnataka',
    logo: '/partners/jssaher-logo.png',
    alt: 'JSS Academy of Higher Education & Research logo',
    note: 'An academic partner in Mysuru',
  },
  {
    name: 'Padmashree Institute of Management & Sciences',
    short: 'Padmashree',
    location: 'Bengaluru, Karnataka',
    logo: '/partners/padmashree-logo.png',
    alt: 'Padmashree Institute logo',
    note: 'An academic partner in Bengaluru',
  },
]

export function Partners() {
  return (
    <section id="partners" className="relative overflow-hidden bg-[#f4f4ef] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <Reveal>
            <p className="section-label !text-[#53675a]">In good company</p>
            <h2 className="mt-4 max-w-lg font-serif text-4xl font-normal leading-tight tracking-tight text-[#1b2922] sm:text-5xl">Research grows through collaboration.</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xl leading-7 text-[#59655e] lg:justify-self-end">We value the exchange of ideas, experience and perspective that makes research communities stronger. We are pleased to work alongside academic partners in Karnataka.</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {partners.map((partner, index) => (
            <Reveal key={partner.short} as="article" delay={index * 100} className="partner-card group relative overflow-hidden rounded-[1.6rem] border border-[#dce0d8] bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#a6b69e] hover:shadow-[0_24px_65px_-45px_rgba(28,51,39,.38)] sm:p-8">
              <div className="flex min-h-[145px] items-center justify-center rounded-2xl bg-[#f7f8f4] p-6 transition-colors duration-500 group-hover:bg-[#f1f4ec]">
                <Image src={partner.logo} alt={partner.alt} width={420} height={234} className="max-h-24 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#718274]">{partner.note}</p>
                  <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-[#1b2922]">{partner.name}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-[#6a746d]"><MapPin className="h-3.5 w-3.5"/>{partner.location}</p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 flex-none text-[#91a08e] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
