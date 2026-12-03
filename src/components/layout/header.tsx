'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/layout/theme-toggle'

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/#partners', label: 'Partners' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-secondary-200/80 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-ink-950/90">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2.5" aria-label="SciX Solutions Home">
              <div className="h-10 w-10 overflow-hidden rounded-lg">
                <Image
                  src="/scix-solutions-logo.png"
                  alt=""
                  width={768}
                  height={768}
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-semibold text-base text-secondary-900 sm:text-lg dark:text-white">
                SciX Solutions
              </span>
            </Link>

            <div className="hidden md:flex md:gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors',
                    pathname === item.href
                      ? 'text-stone-600 dark:text-stone-300'
                      : 'text-secondary-600 hover:text-secondary-900 dark:text-slate-300 dark:hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden md:flex md:items-center md:gap-2.5">
              <Link href="/book-demo"><Button variant="outline" size="sm">Book a demo</Button></Link>
              <Link href="/book-demo"><Button size="sm" className="bg-stone-700 hover:bg-stone-600">Book consultation</Button></Link>
            </div>

            <button
              className="rounded-md p-2 text-secondary-600 hover:bg-secondary-100 md:hidden dark:text-slate-300 dark:hover:bg-white/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="animate-slide-down border-t border-secondary-200 py-4 md:hidden dark:border-white/10"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-md px-2 py-2 text-base font-medium',
                    pathname === item.href
                      ? 'bg-stone-50 text-stone-600 dark:bg-stone-400/10 dark:text-stone-300'
                      : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col gap-3 border-t border-secondary-200 pt-4 dark:border-white/10">
                <>
                  <Link href="/book-demo" onClick={() => setMobileMenuOpen(false)}><Button variant="outline" className="w-full justify-center">Book a demo</Button></Link>
                  <Link href="/book-demo" onClick={() => setMobileMenuOpen(false)}><Button className="w-full justify-center bg-stone-700 hover:bg-stone-600">Book consultation</Button></Link>
                </>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
