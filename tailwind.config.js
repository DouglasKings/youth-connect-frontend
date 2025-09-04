// frontend/tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}", // This line correctly scans all your source files
  ],
  theme: {
    extend: {
      // Example: <div class="bg-uganda-red text-uganda-yellow">...</div>
      colors: {
        "uganda-black": "#000000",
        "uganda-yellow": "#FCDC04",
        "uganda-red": "#D90000",
        "uganda-red-dark": "#B80000", // A darker shade for hover effects
        "uganda-green": "#006400",
        "uganda-blue": "#0077BE",
        "uganda-gray": "#666666",
        "uganda-cream": "#FFFDD0",
      },
      fontFamily: {
        // Sets a clean, modern font for the application
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
