import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          red:     '#CC1518',
          'red-dark': '#A01015',
        },
        obsidian:  '#0D0D0D',
        charcoal:  '#1A1A1A',
        graphite:  '#2A2A2A',
        ash:       '#4A4A4A',
        silver:    '#8A8A8A',
        'off-white': '#F4F4F4',
      },
      fontFamily: {
        display: ['var(--font-oswald)', 'Oswald', 'sans-serif'],
        body:    ['var(--font-inter)',  'Inter',  'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.6s ease forwards',
        'slide-up':   'slideUp 0.6s ease forwards',
        'slide-right': 'slideRight 0.4s ease forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideRight: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [],
}

export default config
