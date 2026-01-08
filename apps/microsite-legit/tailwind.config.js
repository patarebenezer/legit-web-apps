/** @type {import('tailwindcss').Config} */

const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
  mode: 'jit',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        Circular: ['CircularStd', ...defaultTheme.fontFamily.sans]
      },
      screens: {
        xs: { max: '575px' }, // Mobile (iPhone 3 - iPhone XS Max).
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px'
      },
      maxWidth: {
        '1/4': '25%',
        '1/2': '50%',
        '3/4': '75%',
        '2xl': '1440px'
      },
      colors: {
        white: '#FFF',
        'white-light': 'rgba(255, 255, 255, 1)',
        'black-light': 'rgba(0, 0, 0, 1)',
        'gray-dark': 'rgba(119, 118, 118, 1)',
        'gray-light': 'rgba(217, 217, 217, 1)',
        'gray-soft': '#D9D9D9',
        'black-soft': 'rgba(30, 30, 30, 0.4)',
        'green-soft': 'rgba(117, 174, 169, 1)',
        'black-dark': 'rgba(30, 30, 30, 1)'
      },
      fontWeight: {
        hairline: 100,
        'extra-light': 100,
        thin: 200,
        light: 300,
        normal: 400,
        'semi-normal': 450,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        'extra-bold': 800,
        black: 900
      }
    }
  },
  plugins: [require('tailwindcss-debug-screens')]
}
