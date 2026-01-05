/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'speaky-teal': '#35BBBD',
        'speaky-blue': '#235487',
        'speaky-gold': '#EAA843',
        'speaky-light': '#F8FAFB',
        'speaky-dark': '#1A1A2E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
