/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EC',
        paper: '#FFFDF9',
        leaf: {
          DEFAULT: '#2F5233',
          light: '#4C7A52',
          dark: '#1E3320',
        },
        clay: '#A9333D',
        mango: '#E8871E',
        ink: '#1E2A1F',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Public Sans"', 'sans-serif'],
      },
      borderRadius: {
        droplet: '48% 52% 55% 45% / 55% 45% 55% 45%',
      },
    },
  },
  plugins: [],
}
