/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crayon: {
          red: '#F94144',
          orange: '#F3722C',
          yellow: '#F9C74F',
          green: '#90BE6D',
          blue: '#43AA8B',
          purple: '#577590'
        }
      },
      fontFamily: {
        crayon: ['"Comic Neue"', 'cursive', 'sans-serif']
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      animation: {
        marquee: 'marquee 20s linear infinite',
      }
    },
  },
  plugins: [],
}
