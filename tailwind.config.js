/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e7884f',
        secondary: '#98041f',
      },
      transitionDuration: {
        '500': '0.5s',
        '1000': '1s',
      }
    },
  },
  plugins: [],
}

