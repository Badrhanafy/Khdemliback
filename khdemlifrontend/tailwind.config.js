/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fadeInDown': 'fadeInDown 0.3s ease-out',
        'fadeInUp': 'fadeInUp 0.3s ease-out',
        'slideInRight': 'slideInRight 1s ease-out forwards',
        'revealRightToLeft': 'revealRightToLeft 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards',
      },
      keyframes: {
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        revealRightToLeft: {
          '0%': { 'clip-path': 'inset(0 0 0 100%)' },
          '100%': { 'clip-path': 'inset(0 0 0 0)' },
        },
      },
    },
  },
  plugins: [],
}