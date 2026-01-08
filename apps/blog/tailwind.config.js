/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
  mode: 'jit',
  darkMode: 'media',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        dandelion: {
          500: '#F9A307'
        },
        scaffold: {
          100: 'rgba(6, 13, 44, 1)',
          80: 'rgba(6, 13, 44, 0.8)',
          70: 'rgba(6, 13, 44, 0.7)',
          60: 'rgba(6, 13, 44, 0.6)',
          50: 'rgba(6, 13, 44, 0.5)',
          40: 'rgba(6, 13, 44, 0.4)',
          30: 'rgba(6, 13, 44, 0.3)',
          20: 'rgba(6, 13, 44, 0.2)',
          12: 'rgba(6, 13, 44, 0.12)',
          5: 'rgba(6, 13, 44, 0.05)'
        },
        white: {
          100: 'rgba(255, 255, 255, 1)',
          80: 'rgba(255, 255, 255, 0.8)',
          70: 'rgba(255, 255, 255, 0.7)',
          60: 'rgba(255, 255, 255, 0.6)',
          50: 'rgba(255, 255, 255, 0.5)',
          40: 'rgba(255, 255, 255, 0.4)',
          30: 'rgba(255, 255, 255, 0.3)',
          20: 'rgba(255, 255, 255, 0.2)',
          12: 'rgba(255, 255, 255, 0.12)',
          5: 'rgba(255, 255, 255, 0.05)'
        }
      }
    }
  },
  plugins: [require('tailwindcss-debug-screens')]
}
