import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        mango: {
          50: "#FFFBEB",
          100: "#FFF3C4",
          200: "#FFE588",
          300: "#FFD54F",
          400: "#FFCA28",
          500: "#FFC107",
          600: "#FFB300",
          700: "#FF8F00",
          800: "#FF6F00",
          900: "#E65100",
        },
        leaf: {
          50: "#F1F8E9",
          100: "#DCEDC8",
          200: "#C5E1A5",
          300: "#AED581",
          400: "#9CCC65",
          500: "#7CB342",
          600: "#558B2F",
          700: "#33691E",
          800: "#1B5E20",
          900: "#0D3B0D",
        },
        orange: {
          400: "#FFA726",
          500: "#FF9800",
          600: "#F57C00",
        },
        gold: {
          400: "#FFD54F",
          500: "#FFC107",
          600: "#FFB300",
        },
        brown: {
          50: "#EFEBE9",
          100: "#D7CCC8",
          500: "#795548",
          600: "#5D4037",
          700: "#4E342E",
        },
        cream: {
          DEFAULT: "#FFFEF2",
          dark: "#F5F0E0",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          elevated: "#FFFFFF",
        },
        border: "#E8E0D0",
        muted: "#6B6B6B",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "float-slow": "float 8s ease-in-out 1s infinite",
        glow: "glow 3s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-12px) rotate(2deg)" },
          "66%": { transform: "translateY(-6px) rotate(-1deg)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 193, 7, 0.1)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 193, 7, 0.25)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
