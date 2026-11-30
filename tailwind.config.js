/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: {
          bg: '#FAF6EE',
          base: '#F2ECE0',
          sand: '#E5DEC9',
          card: 'rgba(255, 253, 248, 0.86)',
          border: 'rgba(197, 159, 82, 0.35)',
        },
        champagne: {
          light: '#F7EED7',
          DEFAULT: '#C59F52',
          deep: '#A68036',
          dark: '#7F5F22',
          glow: 'rgba(197, 159, 82, 0.2)',
        },
        emeraldInk: {
          DEFAULT: '#112A24',
          deep: '#0B1D18',
          muted: '#3B524B',
          light: '#5C706A',
        },
      },
      fontFamily: {
        arabic: ['"Amiri"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'sway-slow': 'swaySlow 7s ease-in-out infinite',
        'sway-reverse': 'swayReverse 8s ease-in-out infinite',
      },
      keyframes: {
        swaySlow: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(2deg) scale(1.015)' },
        },
        swayReverse: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(-2deg) scale(1.015)' },
        },
      }
    },
  },
  plugins: [],
}
