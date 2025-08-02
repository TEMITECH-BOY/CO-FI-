/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // adjust based on your project structure
  ],
  theme: {
    extend: {
      fontFamily: {
        Noto: ["Noto Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
  