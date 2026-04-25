/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kb-yellow': '#FFCC00',
        'kb-grey': '#4B4B4B',
        'kb-light-grey': '#F5F5F5',
      },
    },
  },
  plugins: [],
}
