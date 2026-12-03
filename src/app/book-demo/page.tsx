import { PublicBookingForm } from '@/components/booking/public-booking-form'
import { ArrowDown, ArrowUpRight, BookOpenCheck, Dna, FlaskConical, Microscope } from 'lucide-react'

const focusAreas = [
  { icon: FlaskConical, name: 'Study design & molecular research', detail: 'Plan a study, assay, or diagnostic workflow' },
  { icon: Dna, name: 'Sequencing & bioinformatics', detail: 'Make sense of NGS and biological data' },
  { icon: BookOpenCheck, name: 'Writing & academic support', detail: 'Shape findings into a clear scientific story' },
]

export default function BookDemoPage() {
  return <main className="consult-page min-h-screen bg-[#f4f1e8] text-[#292d27]">
    <section className="consult-intro relative isolate overflow-hidden bg-[#272d28] text-[#f4f1e8]">
      <div aria-hidden className="consult-molecule pointer-events-none absolute inset-0">
        <svg viewBox="0 0 900 460" className="absolute -right-32 top-4 h-[470px] w-[900px] max-w-none opacity-35" fill="none">
          <path d="M340 25C610 85 610 150 340 220s-270 135 0 215M560 25C290 85 290 150 560 220s270 135 0 215" stroke="#d7d2bd" strokeOpacity=".62" strokeWidth="2" />
          {[70, 140, 210, 280, 350, 420].map((y, i) => <path key={y} d={`M${390 + (i % 2) * 14} ${y}h120`} stroke="#d7d2bd" strokeOpacity=".35" strokeWidth="1.5" />)}
          {[55, 125, 195, 265, 335, 405].map((y, i) => <circle key={y} cx={i % 2 ? 540 : 360} cy={y} r="4" fill="#d7d2bd" />)}
          <circle cx="450" cy="230" r="185" stroke="#d7d2bd" strokeOpacity=".16" />
        </svg>
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:grid-cols-[1fr_.8fr] lg:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-[#d2cdb8]"><span className="h-px w-8 bg-[#c7c1aa]"/> Start with a conversation</p>
          <h1 className="mt-6 font-serif text-5xl font-normal leading-[1.02] tracking-[-.035em] sm:text-7xl">Bring us the research question.<br/><span className="text-[#d5cfba]">We’ll help find the next step.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#d0d1c8] sm:text-lg">Tell us what you’re working on and where you need support. Our team will review the details and follow up to arrange a consultation.</p>
          <a href="#consultation-form" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#e2ddca] transition-colors hover:text-white">Share your project <ArrowDown className="h-4 w-4"/></a>
        </div>
        <div className="consult-intro-note relative border-l border-white/20 pl-6 lg:justify-self-end lg:max-w-sm">
          <Microscope className="h-5 w-5 text-[#d2cdb8]"/>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[.17em] text-[#c4c0ae]">One connected research partner</p>
          <p className="mt-2 font-serif text-2xl leading-snug text-[#f1efe8]">From a first study plan to results you can confidently communicate.</p>
        </div>
      </div>
    </section>

    <section id="consultation-form" className="consult-body relative overflow-hidden py-16 sm:py-24">
      <div aria-hidden className="consult-orbit consult-orbit-one"/><div aria-hidden className="consult-orbit consult-orbit-two"/>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
        <aside className="consult-aside lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#777764]">Your consultation</p>
          <h2 className="mt-4 max-w-md font-serif text-4xl font-normal leading-tight tracking-tight text-[#292d27]">A useful first conversation starts with context.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#65675e]">Let us know your goals, current stage, and the kind of support you’re looking for. We’ll get back to you to confirm your preferred date and coordinate a time directly.</p>
          <div className="mt-9 border-t border-[#d9d4c6]">{focusAreas.map((item, index) => <div key={item.name} className="consult-focus group flex gap-4 border-b border-[#d9d4c6] py-5 transition-all duration-300 hover:translate-x-1"><span className="consult-focus-icon mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[#d1cbb9] bg-[#ece8dc] text-[#646756] transition-all duration-300 group-hover:border-[#777764] group-hover:bg-[#363c34] group-hover:text-[#f3f0e7]"><item.icon className="h-4 w-4"/></span><div><p className="font-medium text-[#30342e]">{item.name}</p><p className="mt-1 text-sm leading-5 text-[#707168]">{item.detail}</p></div><ArrowUpRight className="ml-auto mt-1 h-4 w-4 flex-none text-[#9a9988] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"/></div>)}</div>
          <div className="mt-7 flex items-start gap-3 text-sm leading-6 text-[#65675e]"><span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#e5e1d5] text-[#606653]"><span className="h-1.5 w-1.5 rounded-full bg-current"/></span><p>Choose a preferred date. We’ll contact you to arrange a convenient time.</p></div>
        </aside>

        <div className="consult-form-panel relative rounded-[1.75rem] border border-[#e1dccf] bg-[#fffdf8] p-6 shadow-[0_32px_80px_-54px_rgba(36,43,35,.32)] transition-shadow duration-500 hover:shadow-[0_38px_90px_-52px_rgba(36,43,35,.4)] sm:p-9 lg:p-11">
          <div className="mb-8 flex items-start justify-between gap-5 border-b border-[#e6e0d2] pb-6"><div><p className="text-xs font-semibold uppercase tracking-[.17em] text-[#7a7969]">Consultation request</p><h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#292d27]">Tell us about your work</h2></div><span className="hidden h-12 w-12 items-center justify-center rounded-full bg-[#efecdf] text-[#666957] sm:flex"><FlaskConical className="h-5 w-5"/></span></div>
          <PublicBookingForm />
        </div>
      </div>
    </section>
  </main>
}
