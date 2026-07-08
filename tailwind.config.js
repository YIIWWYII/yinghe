/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ember: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
        },
        volt: {
          50: "#F7FEE7",
          100: "#ECFCCB",
          200: "#D9F99D",
          300: "#BEF264",
          400: "#A3E635",
          500: "#84CC16",
          600: "#65A30D",
          700: "#4D7C0F",
          800: "#3F6212",
          900: "#365314",
        },
        carbon: {
          50: "#F6F7F9",
          100: "#EDEEF1",
          200: "#D5D8DF",
          300: "#B1B6C2",
          400: "#858C9C",
          500: "#677082",
          600: "#525A6B",
          700: "#434957",
          800: "#3A3F4A",
          900: "#25282E",
          950: "#15171A",
          DEFAULT: "#0A0A0B",
        },
        ash: {
          50: "#F7F7F8",
          100: "#EEEEF0",
          200: "#D8D9DC",
          300: "#B6B8BE",
          400: "#8E9099",
          500: "#6E717C",
          600: "#565A64",
          700: "#44474F",
          800: "#2C2E33",
          900: "#1A1B1E",
        },
      },
      fontFamily: {
        display: ['"Oswald"', '"Noto Sans SC"', "sans-serif"],
        sans: ['"Manrope"', '"Noto Sans SC"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
        sc: ['"Noto Sans SC"', "sans-serif"],
      },
      fontSize: {
        "display-xl": ["64px", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-lg": ["40px", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        glow: "0 0 24px -4px rgba(249, 115, 22, 0.5)",
        "glow-volt": "0 0 24px -4px rgba(132, 204, 22, 0.5)",
        card: "0 4px 24px -8px rgba(0, 0, 0, 0.6)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        "stagger-in": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "press": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.96)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out both",
        "scale-in": "scale-in 0.3s ease-out both",
        "slide-up": "slide-up 0.3s ease-out both",
        "stagger-in": "stagger-in 0.5s ease-out both",
        press: "press 0.15s ease-in-out",
        shimmer: "shimmer 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
