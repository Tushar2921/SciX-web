'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, BookOpenCheck, LineChart, FlaskConical, Microscope } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/ui/reveal'

const reasons = [
  { title: 'A question without a clear plan', detail: 'We shape the research question, study design, controls and milestones together.', result: 'A practical study plan', icon: BookOpenCheck },
  { title: 'Results that are hard to connect', detail: 'Wet lab work and analysis are planned as one workflow, with decisions documented along the way.', result: 'Traceable findings', icon: FlaskConical },
  { title: 'Data without a clear story', detail: 'We interpret the evidence in context and help turn it into clear figures and scientific writing.', result: 'A confident next step', icon: LineChart },
]

export function Hero() {
  const [active, setActive] = useState(0)
  const item = reasons[active]
  return (
    <section className="scix-hero relative isolate overflow-hidden text-white">
      <div className="scix-hero-grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:pt-32">
        <div className="relative z-10 max-w-2xl">
          <Reveal variant="fade"><p className="mb-7 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[.18em] text-[#d5d8cc]"><span className="h-px w-8 bg-[#b6b49e]" /> SciX Solutions</p></Reveal>
          <Reveal delay={80}><h1 className="font-serif text-[3.15rem] font-normal leading-[1.04] tracking-[-.04em] sm:text-7xl lg:text-[5rem]">Research support,<br /><span className="text-[#d8d2bd]">from bench to paper.</span></h1></Reveal>
          <Reveal delay={150}><p className="mt-7 max-w-xl text-base leading-8 text-[#e0dfd7] sm:text-lg">Good research needs more than a single service. SciX brings study design, molecular work, bioinformatics and scientific communication together, so every step has a clear purpose.</p></Reveal>
          <Reveal delay={220}><div className="mt-9 flex flex-wrap gap-3">
            <Link href="/book-demo"><Button size="xl" className="rounded-full bg-[#ded9c5] px-7 text-[#252922] hover:bg-[#ece7d4]">Book a consultation <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
            <Link href="/book-demo"><Button size="xl" variant="outline" className="rounded-full border-white/30 bg-transparent px-7 text-white hover:bg-white/10">Book a demo</Button></Link>
          </div></Reveal>
          <Reveal delay={280}><div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-[#d0d2c8]">
            <span className="flex items-center gap-2"><FlaskConical className="h-4 w-4 text-[#c9c4aa]"/> Molecular &amp; diagnostic research</span>
            <span className="flex items-center gap-2"><Microscope className="h-4 w-4 text-[#c9c4aa]"/> Bioinformatics</span>
            <span className="flex items-center gap-2"><BookOpenCheck className="h-4 w-4 text-[#c9c4aa]"/> Scientific communication</span>
          </div></Reveal>
        </div>

        <Reveal variant="fade" delay={120} className="mx-auto w-full max-w-[510px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#2c332e] p-5 shadow-[0_30px_80px_-45px_rgba(0,0,0,.65)] sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4"><div><p className="text-xs font-medium uppercase tracking-[.16em] text-[#e1dfd5]">Where research gets stuck</p><p className="mt-1 text-xs text-[#aaa99e]">Choose a challenge to see how we help</p></div><span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-wider text-[#d4cfba]">Why SciX</span></div>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              {reasons.map((reason, index) => <button key={reason.title} type="button" onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} aria-pressed={active === index} className={`rounded-xl border p-3 text-left text-xs leading-5 transition-colors ${active === index ? 'border-[#c7c1a8]/60 bg-[#c7c1a8]/10 text-white' : 'border-white/10 text-[#bbbcb3] hover:border-white/25'}`}><reason.icon className="mb-2 h-4 w-4 text-[#d4cfba]" />{reason.title}</button>)}
            </div>
            <div className="relative mt-5 min-h-[218px] overflow-hidden rounded-2xl border border-white/10 bg-[#252c27] p-5 sm:p-6">
              <div aria-hidden className="absolute inset-0 opacity-40"><svg viewBox="0 0 440 220" className="h-full w-full" fill="none"><path d="M20 168C78 168 62 77 124 77s47 92 109 92 47-91 109-91 48 90 78 90" stroke="#c5c0a9" strokeWidth="1.5" strokeDasharray="4 7"/><circle cx="124" cy="77" r="21" stroke="#c5c0a9" strokeOpacity=".38"/><circle cx="233" cy="169" r="21" stroke="#c5c0a9" strokeOpacity=".38"/><circle cx="342" cy="78" r="21" stroke="#c5c0a9" strokeOpacity=".38"/></svg></div>
              <div className="relative flex min-h-[170px] flex-col justify-between">
                <div><p className="text-[10px] uppercase tracking-[.18em] text-[#bdb9a5]">The SciX approach</p><h2 className="mt-3 max-w-sm font-serif text-2xl leading-tight text-[#f1efe8]">{item.result}</h2><p className="mt-2 max-w-sm text-sm leading-6 text-[#c4c5bc]">{item.detail}</p></div>
                <div className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-[.14em] text-[#aaa99e]"><span>Question</span><span className="h-px flex-1 bg-[#c5c0a9]/40"/><span className="text-[#e0dac6]">Useful outcome</span></div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs leading-5 text-[#b9bbb2]">One connected team, clear checkpoints, and work you can understand and use.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
