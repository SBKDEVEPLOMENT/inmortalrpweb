import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#e6ebff',
          200: '#c7d2ff',
          300: '#9fb0ff',
          400: '#6e85ff',
          500: '#445fff',
          600: '#2f46d9',
          700: '#2336a6',
          800: '#1d2c85',
          900: '#18246b'
        }
      },
      boxShadow: {
        glow: '0 0 40px rgba(68,95,255,0.35)'
      }
    }
  },
  plugins: []
}
export default config
