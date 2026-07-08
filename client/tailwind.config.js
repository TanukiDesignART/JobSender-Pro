// ============================================
// Tailwind Config
//
// Responsible for JobSender Pro's design tokens: the dark
// glassmorphic palette, type scale, and the aurora/blob keyframes
// used by AnimatedBackground.
//
// Palette:
//   ink        #0A0A0F  page base
//   ink-2      #101018  panel base
//   glass      rgba(255,255,255,0.05) card surface
//   violet     #7C6FFF  primary accent (Developer)
//   coral      #FF9F6E  secondary accent (Designer)
//   mint       #34D399  success / positive stat
//   text       #F5F5F7  primary text
//   text-dim   #9A9AA5  secondary text
// ============================================

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0F',
        'ink-2': '#101018',
        'ink-3': '#16161F',
        violet: {
          DEFAULT: '#7C6FFF',
          soft: '#9C92FF',
        },
        coral: {
          DEFAULT: '#FF9F6E',
          soft: '#FFB98F',
        },
        mint: '#34D399',
        rose: '#FB7185',
        text: {
          DEFAULT: '#F5F5F7',
          dim: '#9A9AA5',
          faint: '#5C5C66',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '28px',
        control: '14px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.35)',
        'glow-violet': '0 0 60px -12px rgba(124,111,255,0.45)',
        'glow-coral': '0 0 60px -12px rgba(255,159,110,0.45)',
      },
      backdropBlur: {
        glass: '24px',
      },
      keyframes: {
        aurora: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '33%': { transform: 'translate(4%, -6%) scale(1.08)' },
          '66%': { transform: 'translate(-3%, 4%) scale(0.96)' },
        },
        'count-pulse': {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        aurora: 'aurora 26s ease-in-out infinite',
        'aurora-slow': 'aurora 38s ease-in-out infinite reverse',
      },
    },
  },
  plugins: [],
};
