/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sage:  { 500: '#4a7c59', 600: '#3d6b4a', 700: '#2f5238' },
        cream: { 100: '#f0f2f0', 200: '#e4e8e4' },
        dark:  { 800: '#1a1a1a', 900: '#111111' },
        mint:  { 400: '#a8d5b5', 500: '#8bc49a' },
      },
      fontFamily: {
        sans:  ['DM Sans', 'sans-serif'],
        mono:  ['DM Mono', 'monospace'],
      },
      borderRadius: { '3xl': '1.5rem', '4xl': '2rem' },
    },
  },
  plugins: [],
}