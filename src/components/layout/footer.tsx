import Link from 'next/link'
import { Mail, MapPin, Phone, Linkedin, Twitter, Github, ArrowRight } from 'lucide-react'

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
      { label: 'Our Partners', href: '/partners' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
    support: [
      { label: 'Client Portal', href: '/portal' },
      { label: 'Book a Demo', href: '/book-demo' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Documentation', href: '/docs' },
    ],
  }

  return (
    <footer className="bg-secondary-950 text-secondary-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="SciX Solutions Home">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-semibold text-xl text-white">SciX Solutions</span>
            </Link>
            <p className="text-secondary-400 mb-6 max-w-xs">
              Where Science Meets Clarity — Integrated Wet-to-Dry Lab Research & Scientific Publishing
            </p>
            <p className="text-secondary-500 text-sm mb-6">
              Precision EveryTime
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-secondary-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-secondary-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-secondary-400 hover:text-white transition-colors" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">More Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.slice(4).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:scixsolutions@gmail.com" className="hover:text-white transition-colors">
                  scixsolutions@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <span>Virtual Consultations Worldwide</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <span>Schedule a Virtual Meeting</span>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-secondary-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-secondary-500 text-sm">
              © {currentYear} SciX Solutions. All rights reserved.
            </p>
            <p className="text-secondary-500 text-sm">
              Confidential & Direct • Mutual NDA Available • Scientific Integrity Guaranteed
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}