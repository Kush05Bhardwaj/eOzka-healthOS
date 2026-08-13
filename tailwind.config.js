/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4f9',
          100: '#e1e8f3',
          200: '#c3d2e7',
          300: '#95b2d7',
          400: '#608cc4',
          500: '#3c6ea9',
          600: '#2b548b',
          700: '#224370',
          800: '#1d395d',
          900: '#0f1f34',
          950: '#08111e',
        },
        health: {
          blue: '#0284c7',
          teal: '#0d9488',
          green: '#10b981',
          amber: '#f59e0b',
          red: '#ef4444',
          purple: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
