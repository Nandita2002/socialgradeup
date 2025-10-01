/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: Ensure this path is correct based on your root directory structure (./src)
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}