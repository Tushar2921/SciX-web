import Link from 'next/link'
import Image from 'next/image'
import { Mail, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { label: 'Experimental Design', href: '/services#experimental-design' },
      { label: 'Molecular Biology', href: '/services#molecular-biology' },
      { label: 'Sequencing Analysis', href: '/services#sequencing' },
      { label: 'Bioinformatics', href: '/services#bioinformatics' },
      { label: 'Academic Research', href: '/services#academic-research' },
      { label: 'Scientific Writing', href: '/services#scientific-writing' },
      { label: 'Diagnostic Optimization', href: '/services#diagnostic' },
      { label: 'Grant Structuring', href: '/services#grant-structuring' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Talents', href: '/#talents' },
      { label: 'Current Partners', href: '/#partners' },
      { label: 'Research Process', href: '/#process' },
      { label: 'Book a Consultation', href: '/book-demo' },
    ],
  }

  return (
    <footer className="border-t border-[#ded9cd] bg-[#292e29] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-6 flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2" aria-label="SciX Solutions Home">
              <div className="h-16 w-16 overflow-hidden rounded-lg bg-white">
                <Image
                  src="/scix-solutions-logo.png"
                  alt=""
                  width={768}
                  height={768}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-xl font-semibold tracking-tight text-white">SciX Solutions</span>
            </Link>
            <p className="mb-4 max-w-xs text-sm leading-6 text-slate-400">
              Where Science Meets Clarity. Integrated wet lab, bioinformatics, and scientific
              Publishing
            </p>
            <p className="mb-6 text-xs uppercase tracking-[0.18em] text-[#d3cfbf]">
              Precision EveryTime
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Wet-Lab &amp; Genomics</h3>
            <ul className="space-y-3">
              {footerLinks.services.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Research &amp; Publishing</h3>
            <ul className="space-y-3">
              {footerLinks.services.slice(4).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <address className="space-y-3 text-sm not-italic text-slate-400">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#d3cfbf]" />
                <a href="mailto:scixsolutions@gmail.com" className="transition-colors hover:text-white">
                  scixsolutions@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#d3cfbf]" />
                <span>Virtual Consultations Worldwide</span>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              © {currentYear} SciX Solutions. All rights reserved.
            </p>
            <p className="text-xs text-slate-500">
              JSSAHER Mysuru &amp; Padmashree Institute Bengaluru · Academic &amp; Research Collaborations
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
