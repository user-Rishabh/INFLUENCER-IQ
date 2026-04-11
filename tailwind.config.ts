import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          DEFAULT: "#e8c870",
          light: "#f1dca0",
          dark: "#b89a42",
        },
        luxury: {
          black: "#07080a",
          zinc: "#141517",
        }
      },
      fontFamily: {
        serif: ["var(--font-playfair)"],
        sans: ["var(--font-outfit)"],
      },
    },
  },
  plugins: [],
};
export default config;
