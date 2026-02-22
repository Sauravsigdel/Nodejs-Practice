/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan all view files (including partials) so utilities like text colors are generated
  content: ["./views/**/*.{html,ejs}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
