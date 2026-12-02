/** @type {import('tailwindcss').Config} */
// RezPoint light theme. Text and button blues pass WCAG AA on these surfaces;
// the brighter brand blue (#0099ff) is only used for the logo mark.
module.exports = {
  // Light only: no dark variants are switched on.
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/docs/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0d1526',
        body: '#3a4a6b',
        muted: '#5b6a87',
        paper: '#f7f8fb',
        surface: '#ffffff',
        rule: 'rgb(13 21 38 / 0.12)',
        brand: '#0099ff',
        action: { DEFAULT: '#0066cc', hover: '#0057ad', soft: '#e6f0fa' },
        ok: { DEFAULT: '#137a46', soft: '#e5f5ec' },
        danger: { DEFAULT: '#b42318', soft: '#fdecee' },
        // Older names still used by the app privacy policies.
        'custom-black': '#252525',
        'midnight-black': '#1B1C1E',
        'artic-blue': '#F0F8FF',
      },
      fontFamily: {
        headings: ['var(--font-rubik)', 'system-ui', 'sans-serif'],
        main: ['var(--font-rubik)', 'system-ui', 'sans-serif'],
        dText: ['var(--font-public-sans)', 'system-ui', 'sans-serif'],
        numbers: ['var(--font-public-sans)', 'system-ui', 'sans-serif'],
        jSans: ['var(--font-public-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        s: '6px',
        m: '10px',
        l: '14px',
      },
      maxWidth: {
        page: '1120px',
        measure: '70ch',
      },
    },
  },
  plugins: [],
}
