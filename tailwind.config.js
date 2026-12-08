/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      colors: {
        cynbit: {
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          500: "#14B8A6",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#064E3B",
          950: "#042F2E",
        },
      },
      boxShadow: {
        soft: "0 4px 24px -2px rgba(6, 78, 59, 0.06)",
        card: "0 10px 30px -5px rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};
