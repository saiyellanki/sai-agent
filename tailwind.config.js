/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './publications.html',
    './publications/**/*.html',
    './assets/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          black: '#090D16',
          dark: '#0F172A',
          card: '#1E293B',
          emerald: '#10B981',
          teal: '#14B8A6',
          slate: '#64748B',
        },
      },
    },
  },
  plugins: [],
};
