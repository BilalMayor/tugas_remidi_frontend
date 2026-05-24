/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        skin: {
          bg: 'rgb(var(--skin-bg) / <alpha-value>)',
          card: 'rgb(var(--skin-card) / <alpha-value>)',
          primary: 'rgb(var(--skin-primary) / <alpha-value>)',
          secondary: 'rgb(var(--skin-secondary) / <alpha-value>)',
          tertiary: 'rgb(var(--skin-tertiary) / <alpha-value>)',
          text: 'rgb(var(--skin-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--skin-text-muted) / <alpha-value>)',
          'text-on-primary': 'rgb(var(--skin-text-on-primary) / <alpha-value>)',
          'text-on-accent': 'rgb(var(--skin-text-on-accent) / <alpha-value>)',
        }
      },
    },
  },
  plugins: [],
}
