/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
       
      },
      screens: {
        '2xl': '2560px', // Override the 2xl breakpoint to 1440px
        'xs': '400px',
      }
    },
  },
  plugins: [],
};
