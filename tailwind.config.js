/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        kaze: {
          bg: '#0a0e1a',
          card: '#141824',
          accent: '#00e5ff',
          muted: '#64748b',
        }
      }
    },
  },
  plugins: [],
}