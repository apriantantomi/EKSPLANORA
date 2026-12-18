/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Poppins', 'Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Poppins', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#e8edf5',
          100: '#c5d1e8',
          200: '#9fb2d9',
          300: '#7893c9',
          400: '#5a7bbf',
          500: '#3c63b5',
          600: '#2d4f9e',
          700: '#1e3a7f',
          800: '#132861',
          900: '#0a1a45',
          950: '#060e28',
        },
        volcano: {
          50: '#fff3e8',
          100: '#ffe0c2',
          200: '#ffca97',
          300: '#ffb46b',
          400: '#ffa34a',
          500: '#ff9229',
          600: '#f07b1a',
          700: '#dc640d',
          800: '#c24e02',
          900: '#9e3a00',
        },
        lava: {
          400: '#ff6b35',
          500: '#ff4500',
          600: '#e03800',
        },
        ash: {
          200: '#e8e4de',
          300: '#d4cec6',
          400: '#b8b0a5',
        }
      },
      backgroundImage: {
        'volcano-gradient': 'linear-gradient(135deg, #0a1a45 0%, #1e3a7f 30%, #3c63b5 60%, #5a7bbf 100%)',
        'orange-gradient': 'linear-gradient(135deg, #ff9229 0%, #ff6b35 50%, #ff4500 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'lava-flow': 'lavaFlow 3s ease-in-out infinite',
        'smoke-rise': 'smokeRise 4s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shake': 'shake 0.5s ease-in-out',
        'celebrate': 'celebrate 1s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 146, 41, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 146, 41, 0.9), 0 0 80px rgba(255, 107, 53, 0.5)' },
        },
        lavaFlow: {
          '0%, 100%': { opacity: '0.7', transform: 'scaleY(1)' },
          '50%': { opacity: '1', transform: 'scaleY(1.05)' },
        },
        smokeRise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '100%': { transform: 'translateY(-60px) scale(1.5)', opacity: '0' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        celebrate: {
          '0%': { transform: 'scale(0) rotate(-180deg)', opacity: '0' },
          '60%': { transform: 'scale(1.2) rotate(10deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
