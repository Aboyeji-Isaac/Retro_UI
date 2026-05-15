import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'retro-red': '#CC4B35',
        'retro-amber': '#E8A84C',
        'retro-olive': '#6B7F5E',
        'retro-silver': '#B0B0B0',
        'retro-dark': '#1A1A1A',
        'retro-terracotta': '#C0472A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        grotesk: ['var(--font-grotesk)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
