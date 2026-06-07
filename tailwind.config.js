/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#f4f1ea',
        ink: '#0e0e0e',
        accent: '#c8ff00',
        coral: '#ff5a3c',
        cloud: '#ffffff',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        brutal: '5px 5px 0 #0e0e0e',
        'brutal-lg': '8px 8px 0 #0e0e0e',
        'brutal-accent': '5px 5px 0 #c8ff00',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
    },
  },
  plugins: [],
}
