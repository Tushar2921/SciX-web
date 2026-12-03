import Link from 'next/link'
import { ArrowRight, Dna, FlaskConical, Microscope } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'

export function Hero() {
  return (
    <section className="scix-hero relative isolate overflow-hidden text-white">
      <div className="scix-hero-grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:pt-32">
        <div className="relative z-10 max-w-2xl">
          <Reveal variant="fade">
            <p className="mb-7 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[.18em] text-[#c5d0c6]">
              <span className="h-px w-8 bg-[#c7d3b2]" /> SciX Solutions
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-serif text-[3.15rem] font-normal leading-[1.04] tracking-[-.04em] sm:text-7xl lg:text-[5rem]">
              Research support,<br /><span className="text-[#c7d3b2]">from bench to paper.</span>
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#d0d8d2] sm:text-lg">
              We support life-science research through molecular and diagnostic work, bioinformatics, study design, and scientific writing. Practical expertise at each stage helps you make clear decisions and move your research forward.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book-demo"><Button size="xl" className="rounded-full bg-[#c7d3b2] px-7 text-[#17231e] hover:bg-[#d7e1c7]">Discuss your research <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="#capabilities" className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm text-white transition-colors hover:border-white/55">View capabilities</Link>
            </div>
          </Reveal>
          <Reveal delay={280}>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-[#c2cdc4]">
              <span className="flex items-center gap-2"><FlaskConical className="h-4 w-4 text-[#c7d3b2]"/> Molecular &amp; diagnostic research</span>
              <span className="flex items-center gap-2"><Dna className="h-4 w-4 text-[#c7d3b2]"/> Bioinformatics</span>
              <span className="flex items-center gap-2"><Microscope className="h-4 w-4 text-[#c7d3b2]"/> Scientific communication</span>
            </div>
          </Reveal>
        </div>

        <Reveal variant="fade" delay={120} className="mx-auto w-full max-w-[500px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#20302a] p-5 shadow-[0_30px_80px_-45px_rgba(0,0,0,.65)] sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <p className="text-xs font-medium uppercase tracking-[.16em] text-[#d4ddd4]">A connected research workflow</p>
              <Dna className="h-4 w-4 text-[#c7d3b2]" aria-hidden="true" />
            </div>
            <div className="relative mt-6">
              <svg viewBox="0 0 460 300" className="h-auto w-full" fill="none" role="img" aria-label="Illustration of a research workflow connecting experimental design, molecular work, bioinformatics and scientific communication">
                <path d="M230 34v230M230 54C110 54 108 244 230 244M230 54c120 0 122 190 0 190" stroke="#c7d3b2" strokeOpacity=".3" strokeWidth="2" />
                <path d="M158 68h144M125 104h210M113 150h234M125 196h210M158 232h144" stroke="#c7d3b2" strokeOpacity=".28" strokeWidth="2" />
                <path d="M230 34v230" stroke="#dfe8d6" strokeOpacity=".8" strokeWidth="2.5" />
                {[54, 100, 146, 192, 238].map((y, i) => <circle key={y} cx={230 + (i % 2 ? 18 : -18)} cy={y} r="5" fill={i % 2 ? '#dbe4d2' : '#b9c9ad'} />)}
                <circle cx="230" cy="150" r="120" stroke="#c7d3b2" strokeOpacity=".1" />
                <circle cx="230" cy="150" r="138" stroke="#c7d3b2" strokeOpacity=".08" />
              </svg>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {['Study design', 'Molecular work', 'Data analysis', 'Scientific writing'].map((label) => <div key={label} className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-3 text-center text-xs leading-5 text-[#d5ded6]">{label}</div>)}
              </div>
            </div>
            <p className="mt-5 text-center text-xs leading-5 text-[#aebbb0]">Choose the support your project needs, with a clear view of how each piece fits.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
