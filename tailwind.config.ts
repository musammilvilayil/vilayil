import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { forest: '#183C2B', leaf: '#34734A', sage: '#D7E5CB', cream: '#F5F2E8', charcoal: '#333333' }, fontFamily: { sans: ['Arial', 'sans-serif'] } } }, plugins: [] };
export default config;
