/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          light: '#FDFBF7', // Warm beige/cream
          DEFAULT: '#8C6239', // Mid brown
          dark: '#4A2E1B', // Dark coffee brown
          deep: '#2C1A10', // Deep roasted brown
          accent: '#D4A373' // Golden accent
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
