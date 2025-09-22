/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        Orange: '#FFA500',
        mildorange: '#FDECC0',
        maroon: '#800000',
        mildbrown: '#712008',
        darkbrown: '#460809',
        yellow: '#FFCC52',
        brown: '#BA3A13',
        mildyellow: '#F69B09',
      },
      fontFamily: {
        londrina: ['"Londrina Solid"', 'cursive'],
        pixelify: ['"Pixelify Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
