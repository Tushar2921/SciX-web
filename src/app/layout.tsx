import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from './providers'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Toaster } from 'react-hot-toast'

const siteUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SciX Solutions | Precision EveryTime',
    template: '%s | SciX Solutions',
  },
  description: 'Where Science Meets Clarity — Integrated Wet-to-Dry Lab Research & Scientific Publishing. Complete end-to-end solutions from benchtop molecular biology to peer-reviewed publication.',
  keywords: ['scientific research', 'molecular biology', 'bioinformatics', 'academic writing', 'sequencing analysis', 'dissertation support', 'grant writing', 'publication support'],
  authors: [{ name: 'SciX Solutions' }],
  creator: 'SciX Solutions',
  publisher: 'SciX Solutions',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'SciX Solutions',
    title: 'SciX Solutions | Precision EveryTime',
    description: 'Where Science Meets Clarity — Integrated Wet-to-Dry Lab Research & Scientific Publishing',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'SciX Solutions - Precision EveryTime',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SciX Solutions | Precision EveryTime',
    description: 'Where Science Meets Clarity — Integrated Wet-to-Dry Lab Research & Scientific Publishing',
    images: ['/og-image.svg'],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0ea5e9' },
    { media: '(prefers-color-scheme: dark)', color: '#0369a1' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="dns-prefetch" href="https://challenges.cloudflare.com" />
        <link rel="dns-prefetch" href="https://api.resend.com" />
      </head>
      <body className="bg-white text-secondary-900">
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1e293b',
                color: '#f8fafc',
                borderRadius: '0.5rem',
                padding: '1rem',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#f8fafc',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#f8fafc',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
