/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FBF2F4',
          100: '#F5E0E5',
          200: '#E9BFC9',
          300: '#D993A5',
          400: '#C25F7A',
          500: '#A53859',
          600: '#8E2447',
          700: '#7B1636',
          800: '#5E1029',
          900: '#3F0B1D',
        },
        gold: {
          light: '#EBD9A8',
          DEFAULT: '#C9A24B',
          dark: '#A8842F',
        },
        cream: '#FBF8F3',
        beige: '#F3EADD',
        sand: '#E8DCC8',
        ink: '#2B1F22',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(123,22,54,0.18)',
        card: '0 2px 14px -4px rgba(63,11,29,0.10)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(18px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideIn: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        slideLeft: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        pop: {
          '0%': { transform: 'scale(.9)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        'floaty-slow': 'floaty 8s ease-in-out infinite',
        fadeUp: 'fadeUp .7s cubic-bezier(.2,.7,.2,1) both',
        fadeIn: 'fadeIn .4s ease both',
        slideIn: 'slideIn .35s cubic-bezier(.2,.7,.2,1) both',
        slideLeft: 'slideLeft .3s cubic-bezier(.2,.7,.2,1) both',
        pop: 'pop .25s ease both',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
