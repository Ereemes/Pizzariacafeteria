import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        encanto: {
          green: '#1B4332',
          greenMid: '#2D6A4F',
          gold: '#C8963E',
          cream: '#F5EDD6',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(27, 67, 50, 0.08)',
        'card-hover': '0 8px 32px rgba(27, 67, 50, 0.16)',
      },
      animation: {
        'bounce-once': 'bounceOnce 0.4s ease',
        'pulse-scale': 'pulseScale 0.3s ease',
      },
      keyframes: {
        bounceOnce: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
        },
        pulseScale: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.92)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
