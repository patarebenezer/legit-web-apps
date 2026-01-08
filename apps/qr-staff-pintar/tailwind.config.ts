/** @type {import('tailwindcss').Config} */
import type { Config } from 'tailwindcss';
const defaultTheme = require('tailwindcss/defaultTheme');

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        Satoshi: ['Satoshi', ...defaultTheme.fontFamily.sans]
      },
      screens: {
        fit: '448px',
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
        fooma: {
          primary: 'rgba(18, 25, 55, 1)',
          black: '#000000',
          grey: '#828282',
          red: '#FF0A44',
          yellow: '#FFD986',
          white: '#FFFFFF',
          'dark-grey': '#414042',
          'light-grey': '#D3D3D3',
          'light-red': '#E25959',
          'red-grey': '#6F5C5C',
          'yellow-grey': '#957D40',
          darkBlue: 'rgba(30,34,45,255)'
        },
        foreg: {
          80: 'rgba(72, 72, 72, 1)',
          20: 'rgba(186, 186, 186,1)'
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
        },
        black: {
          100: 'rgba(26, 26, 26, 1)',
          80: 'rgba(26, 26, 26, 0.8)',
          70: 'rgba(26, 26, 26, 0.7)',
          60: 'rgba(26, 26, 26, 0.6)',
          50: 'rgba(26, 26, 26, 0.5)',
          40: 'rgba(26, 26, 26, 0.4)',
          30: 'rgba(26, 26, 26, 0.3)',
          20: 'rgba(26, 26, 26, 0.2)',
          12: 'rgba(26, 26, 26, 0.12)',
          5: 'rgba(26, 26, 26, 0.05)'
        },
        brand: {
          'step-1': '#FF0A44',
          'step-2': '#FF1F4B',
          'step-3': '#FF3452',
          'step-4': '#FF4959',
          'step-5': '#FF5E60',
          'step-6': '#FF7367',
          'step-7': '#FF886E',
          'step-8': '#FF9D75',
          'step-9': '#FFB27C',
          'step-10': '#FFC783',
          'step-11': '#FFDC8A',
          'step-12': '#FFF58F'
        },
        'scl-green': {
          100: 'rgba(34, 195, 145, 1)',
          10: 'rgba(34, 195, 145, 0.1)'
        },
        'scl-primary': {
          100: 'rgba(42, 56, 116, 1)'
        },
        'red-monza': {
          'alpha-channel': {
            100: 'rgba(207, 0, 49, 1)',
            10: 'rgba(207, 0, 49, 0.1)'
          },
          'tint-shades': {
            900: '#940731',
            800: '#AE0331',
            700: '#CF0031',
            600: '#F6083A',
            500: '#FF2C50',
            400: '#FF637A',
            300: '#FF9BA7',
            200: '#FFC8CF',
            100: '#FFE1E4',
            50: '#FFF0F1'
          }
        },
        'radical-red': {
          600: '#EC126B',
          400: '#FF699C',
          100: '#EC126B1A'
        },
        'electric-violet': {
          400: '#A282FF'
        },
        dandelion: {
          400: '#FFC520',
          500: '#F9A307'
        }
      },
      fontWeight: {
        hairline: '100',
        'extra-light': '100',
        thin: '200',
        light: '300',
        normal: '400',
        'semi-normal': '450',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        'extra-bold': '800',
        black: '900'
      }
    }
  },
  corePlugins: {
    preflight: false
  },
  plugins: []
};
export default config;
