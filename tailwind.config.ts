import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
        ink: {
          950: '#04080d',
          900: '#060c14',
          800: '#0a1420',
          700: '#101f2e',
          600: '#16293b',
          500: '#1f3a50',
        },
        ice: '#e8fbff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        label: '0.22em',
      },
      boxShadow: {
        'glow-cyan': '0 0 0 1px rgba(34,211,238,0.22), 0 22px 70px -28px rgba(34,211,238,0.5)',
        'glow-soft': '0 26px 60px -34px rgba(8,51,68,0.55)',
        'glow-inset': 'inset 0 1px 0 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'cyan-sheen': 'linear-gradient(110deg, transparent 20%, rgba(165,243,252,0.35) 45%, transparent 70%)',
        'grid-fade': 'radial-gradient(ellipse at 50% 0%, rgba(34,211,238,0.16), transparent 62%)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out both',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-down': 'slideDown 0.3s ease-out both',
        'scale-in': 'scaleIn 0.35s ease-out both',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'floatSlow 11s ease-in-out infinite',
        orbit: 'orbit 28s linear infinite',
        'orbit-slow': 'orbit 46s linear infinite',
        'orbit-reverse': 'orbit 36s linear infinite reverse',
        drift: 'drift 16s ease-in-out infinite',
        marquee: 'marquee 46s linear infinite',
        sheen: 'sheen 4.5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 3.2s ease-in-out infinite',
        'dash-draw': 'dashDraw 2.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'grid-pan': 'gridPan 30s linear infinite',
        'bar-grow': 'barGrow 1.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scroll-cue': 'scrollCue 2.4s ease-in-out infinite',
        blink: 'blink 1.6s steps(2, start) infinite',
        'signal-sweep': 'signalSweep 4.8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'beam-flow': 'beamFlow 3.4s linear infinite',
        'peak-breathe': 'peakBreathe 3.8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-9px) translateX(6px)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(2%, -3%, 0) scale(1.06)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '60%, 100%': { transform: 'translateX(140%)' },
        },
        pulseRing: {
          '0%': { opacity: '0.55', transform: 'scale(0.82)' },
          '70%': { opacity: '0', transform: 'scale(1.35)' },
          '100%': { opacity: '0', transform: 'scale(1.35)' },
        },
        dashDraw: {
          from: { strokeDashoffset: '1' },
          to: { strokeDashoffset: '0' },
        },
        gridPan: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '64px 64px' },
        },
        barGrow: {
          from: { transform: 'scaleY(0.05)' },
          to: { transform: 'scaleY(1)' },
        },
        scrollCue: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        signalSweep: {
          '0%': { transform: 'translateX(-20%)', opacity: '0' },
          '18%': { opacity: '0.9' },
          '82%': { opacity: '0.9' },
          '100%': { transform: 'translateX(120%)', opacity: '0' },
        },
        beamFlow: {
          '0%': { strokeDashoffset: '120' },
          '100%': { strokeDashoffset: '0' },
        },
        peakBreathe: {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '0.75' },
          '50%': { transform: 'scaleY(1.22)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
export default config
