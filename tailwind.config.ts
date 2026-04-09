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
        bg: '#080c14',
        bg2: '#0d1220',
        surface: '#141c2e',
        surface2: '#1a2540',
        accent: '#00e5ff',
        accent2: '#7c3aed',
        accent3: '#10b981',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
