/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8f6',
          100: '#fce9e4',
          200: '#f9d4c9',
          300: '#f5b8a4',
          400: '#f0947d',
          500: '#eb7055',
          600: '#d85638',
          700: '#b5432b',
          800: '#943726',
          900: '#7a3023',
        },
        secondary: {
          50: '#f6f9f4',
          100: '#d8e3d3',
          200: '#bcceb0',
          300: '#9fb98d',
          400: '#83a56a',
          500: '#679046',
          600: '#537536',
          700: '#3f5a29',
          800: '#2c401d',
          900: '#1a2612',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfaf5',
          200: '#fbf5ed',
          300: '#f7ede0',
          400: '#f1e0cc',
          500: '#e8d0b3',
          600: '#d4b088',
          700: '#c0925d',
          800: '#9f7643',
          900: '#7d5d34',
        },
        luxury: {
          beige: '#f5f1ed',
          sand: '#e8ded2',
          taupe: '#b8a99a',
          charcoal: '#2c2c2c',
        },
      },
      fontFamily: {
        sans: ['Inter var', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'fade-up': 'fadeUp 0.6s ease-out',
        'fade-down': 'fadeDown 0.6s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'parallax': 'parallax 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        parallax: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'soft': '0 2px 20px -3px rgba(0, 0, 0, 0.06), 0 10px 25px -5px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 10px 50px -5px rgba(0, 0, 0, 0.08), 0 20px 30px -10px rgba(0, 0, 0, 0.06)',
        'inner-soft': 'inset 0 2px 6px 0 rgba(0, 0, 0, 0.03)',
        'luxury': '0 4px 24px rgba(0, 0, 0, 0.08)',
      },
      letterSpacing: {
        luxury: '0.05em',
      },
    },
  },
  plugins: [],
}
