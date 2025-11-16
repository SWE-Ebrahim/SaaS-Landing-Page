/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#2E8BFF',
          green: '#00DA8E',
          dark: '#000000',
        },
        text: {
          light: '#F1F5F9',
        },
        card: {
          gray: '#111518',
        }
      },
    },
  },
  plugins: [],
}