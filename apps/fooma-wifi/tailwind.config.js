/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        scaffold: { 100: '#060D2C' },
        green: { 100: '#22C391' },
        red: { 400: '#FF637A', 700: '#CF0031' },
        purple: { 20: 'linear-gradient(90.43deg, #3F4AA1 0%, #883C97 100%, #9C5E97 100%)' },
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
      // backgroundImage: {
      //   'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      //   'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      // }
    }
  },
  plugins: []
}
