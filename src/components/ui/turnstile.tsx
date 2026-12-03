'use client'

import { useEffect, useRef } from 'react'

interface TurnstileProps {
  id?: string
  siteKey?: string
  theme?: 'light' | 'dark' | 'auto'
  size?: 'normal' | 'compact'
  onVerify?: (token: string) => void
  onExpire?: () => void
  onError?: () => void
}

export function Turnstile({
  id = 'turnstile-container',
  siteKey,
  theme = 'auto',
  size = 'normal',
  onVerify,
  onExpire,
  onError,
}: TurnstileProps) {
  const widgetIdRef = useRef<number | null>(null)
  const scriptLoadedRef = useRef(false)

  useEffect(() => {
    const key = siteKey || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

    if (!key) {
      console.warn('Turnstile site key not configured')
      return
    }

    // Load Turnstile script
    const loadScript = () => {
      if (scriptLoadedRef.current) {
        renderWidget()
        return
      }

      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = () => {
        scriptLoadedRef.current = true
        renderWidget()
      }
      script.onerror = () => {
        console.error('Failed to load Turnstile script')
      }
      document.head.appendChild(script)
    }

    const renderWidget = () => {
      if (typeof window === 'undefined' || !window.turnstile) return

      const container = document.getElementById(id)
      if (!container) return

      // Clear existing widget
      container.innerHTML = ''

      widgetIdRef.current = window.turnstile.render(`#${id}`, {
        sitekey: key,
        theme,
        size,
        callback: (token: string) => {
          onVerify?.(token)
        },
        'expired-callback': () => {
          onExpire?.()
        },
        'error-callback': () => {
          onError?.()
        },
      })
    }

    loadScript()

    return () => {
      if (widgetIdRef.current !== null && typeof window !== 'undefined' && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [id, siteKey, theme, size, onVerify, onExpire, onError])

  return <div id={id} />
}

// Global type declaration
declare global {
  interface Window {
    turnstile: {
      render: (container: string, options: any) => number
      remove: (widgetId: number) => void
      reset: (widgetId: number) => void
      getResponse: (widgetId: number) => string
    }
  }
}
