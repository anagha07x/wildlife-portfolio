import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx,mdx}', './components/**/*.{ts,tsx,mdx}', './data/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        pepper: '#0F180A',
        forest: '#1F2D13',
        nettle: '#384929',
        hinterland: '#37460F',
        deathworld: '#5A6A31',
        sage: '#838E57',
        rejuvenate: '#C6C7A6',
        parchment: '#F3EFE6',
        'parchment-muted': '#B8B89E',
        brass: '#C2A878',
      },
      fontFamily: {
        display: ['var(--font-instrument)', 'Georgia', 'serif'],
        kicker: ['var(--font-cinzel)', 'Georgia', 'serif'],
        mono: ['var(--font-plex)', 'monospace'],
        body: ['var(--font-newsreader)', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'editorial': '0.28em',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
