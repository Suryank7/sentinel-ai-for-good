/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sentinel-dark': '#0f172a',
        'sentinel-card': '#1e293b',
        'sentinel-accent': '#38bdf8',
        'risk-low': '#22c55e',
        'risk-medium': '#eab308',
        'risk-high': '#ef4444',
      },
    },
  },
  plugins: [],
}
