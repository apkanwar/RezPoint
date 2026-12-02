/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");


module.exports = withMT({
  darkMode: 'class',
  safelist: [
    'grid-cols-1',
    'grid-cols-2',
    'grid-cols-3',
    'grid-cols-4',
    'grid-cols-5',
    'grid-cols-6',
    'bg-plum',
    'border-plum',
    'hover:text-plum'
  ],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'custom-black': '#252525',
        'midnight-black': '#1B1C1E',
        'grey-black': '#545454',
        'artic-blue': '#F0F8FF',
        'eazy-main': {
          25: '#00c1ff40',
          50: '#00c1ff80',
          75: '#00c1ffbf',
          90: '#00c1ffe6',
          100: '#0099FF',
        },
        'plum': '#8740b2',
        'gold': '#D09D45',
      },
      fontFamily: {
        'headings': ['Rubik', 'sans-serif'],
        'dText': ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
        'numbers': ['Inter', 'sans-serif'],
        'main': ['var(--font-league-spartan)', 'League Spartan', 'sans-serif'],
        'jSans': ['Noto Sans', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-100%)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up':    'fadeUp 0.6s cubic-bezier(.22,1,.36,1) both',
        'fade-in':    'fadeIn 0.8s ease both',
        'slide-down': 'slideDown 0.55s cubic-bezier(.22,1,.36,1) both',
      }
    }
  },
  plugins: [],
})
