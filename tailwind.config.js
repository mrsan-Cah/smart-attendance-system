/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",     // Include all files in /app directory
    "./pages/**/*.{js,ts,jsx,tsx}",   // Include /pages if any
    "./components/**/*.{js,ts,jsx,tsx}", // Include all components
    "./src/**/*.{js,ts,jsx,tsx}",     // Include src folder if used
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16a34a",           // Custom green
        secondary: "#3b82f6",         // Custom blue
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"], // Default font
      },
    },
  },
  plugins: [],
};
