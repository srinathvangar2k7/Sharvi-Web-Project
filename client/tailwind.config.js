/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#082B55",
          deep: "#061B35",
          orange: "#FF5A24",
          "orange-hover": "#E64A17",
          light: "#F5F7FA",
          slate: "#475569",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
        display: ['"Manrope"', '"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -2px rgba(8, 43, 85, 0.06)",
        card: "0 12px 36px -8px rgba(8, 43, 85, 0.10)",
        elevated: "0 20px 50px -12px rgba(6, 27, 53, 0.18)",
      },
    },
  },
  plugins: [],
};
