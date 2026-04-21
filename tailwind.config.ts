import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF0091',
        'primary-dark': '#cc0074',
        accent: '#1ebe5b',
        dark: '#141414',
        'dark-2': '#1c1c1c',
        whatsapp: '#25D366',
      },
    },
  },
  plugins: [],
}
export default config
