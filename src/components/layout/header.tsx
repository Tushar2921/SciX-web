'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, User, LogOut, LayoutDashboard, Calendar, Mail } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { signOut, useSession } from 'next-auth/react'

export function Header() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  const userNavItems = session ? [
    { href: '/portal', label: 'Client Portal', icon: LayoutDashboard },
    { href: '/portal/bookings', label: 'My Bookings', icon: Calendar },
    { href: '/portal/inquiries', label: 'My Inquiries', icon: Mail },
  ] : []

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-secondary-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2" aria-label="SciX Solutions Home">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="hidden font-semibold text-xl text-secondary-900 sm:block">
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
                      ? 'text-primary-600'
                      : 'text-secondary-600 hover:text-secondary-900'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {session ? (
              <div className="hidden md:flex md:items-center md:gap-4">
                {userNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-2 text-sm font-medium text-secondary-600 hover:text-secondary-900"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
                <div className="flex items-center gap-3 pl-4 border-l border-secondary-200">
                  <span className="text-sm text-secondary-600">{session.user?.name || session.user?.email}</span>
                  <form action="/api/auth/signout" method="POST">
                    <Button type="submit" variant="ghost" size="sm" className="gap-1">
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </Button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex md:items-center md:gap-3">
                <Link href="/login">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </div>
            )}

            <button
              className="md:hidden p-2 rounded-md text-secondary-600 hover:bg-secondary-100"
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
          <div id="mobile-menu" className="md:hidden py-4 border-t border-secondary-200 animate-slide-down">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-2 py-2 text-base font-medium rounded-md',
                    pathname === item.href
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-secondary-200 flex flex-col gap-3">
                {session ? (
                  <>
                    {userNavItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-2 py-2 text-base font-medium text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900 rounded-md"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </Link>
                    ))}
                    <div className="flex items-center gap-3 px-2 py-2">
                      <span className="text-sm text-secondary-600 flex-1">{session.user?.name || session.user?.email}</span>
                      <form action="/api/auth/signout" method="POST">
                        <Button type="submit" variant="ghost" size="sm" className="w-full justify-start gap-2">
                          <LogOut className="h-4 w-4" />
                          Sign Out
                        </Button>
                      </form>
                    </div>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full justify-center">Sign In</Button>
                    </Link>
                    <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full justify-center">Get Started</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}