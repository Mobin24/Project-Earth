/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#0D2214', mid: '#1B3B22' },
        ink: { DEFAULT: '#0D2214', soft: '#46534A' },
        paper: '#FBFCFA',
        mist: '#EDF2E9',
        leaf: '#446838', // green for text and icons on light backgrounds
        sage: '#A9BFA0', // secondary text on dark backgrounds
        sprout: '#CDE59A', // accent on dark backgrounds
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
        march: 'march 70s linear -14s infinite',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        march: { from: { left: '-12rem' }, to: { left: '100%' } },
      },
    },
  },
  plugins: [],
}
