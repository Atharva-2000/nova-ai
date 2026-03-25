/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Sora'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        display: ["'Clash Display'", "'Sora'", "sans-serif"],
      },
      colors: {
        nova: {
          50:  "#f0f4ff",
          100: "#e0eaff",
          200: "#c2d4ff",
          300: "#93b4ff",
          400: "#5a88ff",
          500: "#2d5ff7",
          600: "#1a44e0",
          700: "#1533b5",
          800: "#162c93",
          900: "#172874",
        },
        ink: {
          50:  "#f7f7f8",
          100: "#eeeff2",
          200: "#d9dae0",
          300: "#b6b9c6",
          400: "#8e91a3",
          500: "#6f7285",
          600: "#595c6d",
          700: "#484b59",
          800: "#3d3f4c",
          900: "#181920",
          950: "#0e0f15",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease forwards",
        "slide-up": "slideUp 0.35s cubic-bezier(0.16,1,0.3,1) forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "typing": "typing 1.2s steps(3, end) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideUp: {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%,100%": { opacity: 0.5 },
          "50%": { opacity: 1 },
        },
        typing: {
          "0%": { content: "''" },
          "33%": { content: "'·'" },
          "66%": { content: "'··'" },
          "100%": { content: "'···'" },
        },
      },
    },
  },
  plugins: [],
};
