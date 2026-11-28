/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        night: '#0F172A',
        turquoise: '#2DD4BF',
        sunset: '#F59E0B',
        cream: '#FAF7F2',
      },
      fontFamily: {
        title: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'fade-up': { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'none' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'fade-up': 'fade-up .6s ease-out both',
        float: 'float 4s ease-in-out infinite',
        marquee: 'marquee 25s linear infinite',
      },
    },
  },
  plugins: [],
};