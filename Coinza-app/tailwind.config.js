/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        royal: {
          bg: '#17152B',
          surface: '#1F1C3A',
          card: '#242142',
          elevated: '#2C2850',
          border: '#3B3568',
        },
        gold: {
          light: '#FFE799',
          DEFAULT: '#F5C443',
          deep: '#C89214',
        },
        limeaccent: {
          light: '#D9F99D',
          DEFAULT: '#A3E635',
          deep: '#65A30D',
        },
      },
    },
  },
  plugins: [],
}
