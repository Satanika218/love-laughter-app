/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'laugh-red': '#E63946',
        'midnight': '#1D3557',
        'spotlight': '#FFB703',
        'stage-white': '#F1FAEE',
        'teal': '#2A9D8F',
      },
      fontFamily: {
        'display': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}