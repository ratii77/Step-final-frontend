/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    extend: {
      colors: {
        primary: {
          50: '#edf9ff',
          100: '#d6f0ff',
          200: '#b5e4ff',
          300: '#83d2ff',
          400: '#46b6ff',
          500: '#1b98ff',
          600: '#0f7ae6',
          700: '#0c61b4',
          800: '#0f538f',
          900: '#0f4775',
        },
        accent: '#14b8a6',
      },
      boxShadow: {
        soft: '0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.04)'
      }
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
