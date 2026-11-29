/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#762E3B',
        'dark-burgundy': '#54232D',
        cream: '#F5EFE5',
        beige: '#E8DCCB',
        brown: '#392B25',
        gold: '#B99A62',
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
