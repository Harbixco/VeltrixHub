/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // ── Core palette (unchanged from original) ──
          navy:          '#050f2c',
          'navy-light':  '#0a1a45',
          blue:          '#1a3ebd',
          'blue-light':  '#2d55e0',
          'blue-dark':   '#0f2580',
          orange:        '#e85d04',
          'orange-light':'#f77f00',
          'orange-dark': '#c44b02',

          // ── Semantic design-system tokens (new) ──
          gray:   '#f9fafb',   // Light section background
          border: '#e5e7eb',   // Borders and dividers
          text:   '#4b5563',   // Body / paragraph text
          muted:  '#9ca3af',   // Labels, captions, metadata
        },
      },
      fontFamily: {
        // Clash Display kept as fallback; Plus Jakarta Sans is primary
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        'marquee-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'wa-pulse': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'marquee-scroll': 'marquee-scroll 32s linear infinite',
        kenburns: 'kenburns 8s ease-out infinite alternate',
        'wa-pulse': 'wa-pulse 2.2s ease-out infinite',
        fadeUp: 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      // backgroundImage gradients removed — none were used in any JSX file
      // animation tokens removed — float/pulse-slow/spin-slow not found in JSX
    },
  },
  plugins: [],
}
