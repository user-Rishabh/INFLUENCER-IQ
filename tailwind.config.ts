import type { Config } from "tailwindcss";

const config: Config = {
<<<<<<< HEAD
=======
  darkMode: "class",
>>>>>>> master
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        sidebar: "hsl(var(--sidebar) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
<<<<<<< HEAD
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
=======
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
        },
        // Brand palette
        cream: "#F5F0EB",
        navy: "#1A1A2E",
        gold: {
          DEFAULT: "#F5C842",
          dark: "#C49A0A",
          light: "#FDF0B5",
        },
        coral: "#E85D5D",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
        serif: ["var(--font-outfit)", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        gold: "0 8px 30px rgba(245,200,66,0.25)",
        navy: "0 8px 30px rgba(26,26,46,0.25)",
        warm: "0 4px 20px rgba(26,26,46,0.08)",
      },
      keyframes: {
        "float-bob": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        float: "float-bob 4s ease-in-out infinite",
>>>>>>> master
      },
    },
  },
  plugins: [],
};
export default config;
