/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#ffb612',
          50: '#fff8e6',
          100: '#ffecbf',
          300: '#ffd060',
          400: '#ffc233',
          500: '#ffb612',
          600: '#e09a00',
          700: '#b37700',
          800: '#8a5a00',
        },
        ink: {
          DEFAULT: '#0b0b0d',
          900: '#0b0b0d',
          800: '#131317',
          700: '#1c1c22',
          600: '#2a2a33',
        },
        paper: {
          DEFAULT: '#f6f3ec',
          100: '#efeadf',
        },
        neon: '#ff3b3b',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-oswald)', 'Impact', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,182,18,.25), 0 10px 40px -10px rgba(255,182,18,.45)',
      },
      keyframes: {
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': {
            opacity: '1',
            textShadow:
              '0 0 6px rgba(255,182,18,.9), 0 0 20px rgba(255,182,18,.7), 0 0 42px rgba(255,140,0,.6), 0 0 80px rgba(255,120,0,.4)',
          },
          '20%, 24%, 55%': { opacity: '.55', textShadow: 'none' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1.15)' },
        },
      },
      animation: {
        flicker: 'flicker 4s linear infinite',
        marquee: 'marquee 40s linear infinite',
        'slow-zoom': 'slow-zoom 20s ease-out forwards',
      },
    },
  },
  plugins: [],
};
