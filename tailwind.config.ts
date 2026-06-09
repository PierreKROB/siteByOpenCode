import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#7A9E7E",
          50: "#F2F6F2",
          100: "#E0ECE1",
          200: "#C1D9C3",
          300: "#9EC2A1",
          400: "#7A9E7E",
          500: "#5C8361",
          600: "#4A6B4E",
          700: "#3A553D",
          800: "#2A3F2D",
          900: "#1A271C",
        },
        terracotta: {
          DEFAULT: "#C17853",
          50: "#F8EFEA",
          100: "#F0DCD1",
          200: "#E1B9A3",
          300: "#D29675",
          400: "#C17853",
          500: "#A85F3C",
          600: "#8A4C30",
          700: "#6C3A25",
          800: "#4E281A",
          900: "#30180F",
        },
        anthracite: "#2D2D2D",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
