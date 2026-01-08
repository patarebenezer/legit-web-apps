/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      backgroundImage: {
        'banner-gradient': 'linear-gradient(99.3deg, #51056B -2.58%, #2D056B 28.24%, #4B056B 100.71%)'
      },
      colors: {
        white: {
          200: 'rgba(255, 255, 255, 0.2)'
        },
        dandelion: {
          300: '#FFDD62'
        },
        'radical-red': {
          600: '#EC126B'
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
        }
      }
    }
  },
  plugins: []
}
