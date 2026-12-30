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
        emerald: {
          deep: '#0D5C46',
          mid: '#0B4938',
          midnight: '#072E25',
        },
        gold: {
          light: '#F7E199',
          DEFAULT: '#D4AF37',
          deep: '#9A7616',
        },
        mint: {
          bg: '#F0FAF6',
        },
      },
    },
  },
  plugins: [],
}
