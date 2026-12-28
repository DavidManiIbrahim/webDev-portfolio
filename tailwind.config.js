/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b090d',
        panel: '#141118',
        line: '#2a2530',
        haze: '#a7a1ad',
        violet: { DEFAULT: '#a855f7', deep: '#6b21a8' },
        aqua: '#22d3ee',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 32s linear infinite' },
    },
  },
  plugins: [],
};
