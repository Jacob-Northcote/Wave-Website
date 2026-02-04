/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: '#00E5FF',
          dark: '#050505',
          card: '#0A0A0A',
        }
      }
    },
  },
  plugins: [],
}
