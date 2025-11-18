/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f3460',
        secondary: '#16213e',
        accent: '#e94560',
        highlight: '#533483',
      },
      fontFamily: {
        'chinese': ['"Noto Sans SC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
