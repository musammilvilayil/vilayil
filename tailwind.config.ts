import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#183C2B', deep: '#10291D' },
        leaf: '#34734A',
        sage: { DEFAULT: '#D7E5CB', soft: '#E6EFDD' },
        cream: { DEFAULT: '#F5F2E8', warm: '#EFEADB' },
        charcoal: '#333333',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'var(--font-malayalam)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'var(--font-malayalam)', 'system-ui', 'sans-serif'],
        ml: ['var(--font-malayalam)', 'var(--font-inter)', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      transitionTimingFunction: { soft: 'cubic-bezier(.22,.7,.2,1)' },
    },
  },
  plugins: [],
};

export default config;
