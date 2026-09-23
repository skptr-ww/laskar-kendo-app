// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js"
    // Add other paths as needed for your project structure
  ],
  theme: {
    extend: {
      // Customize or extend Tailwind's default theme here
    },
  },
  plugins: [
    // Add Tailwind plugins here
  ],
}
