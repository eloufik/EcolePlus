import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./styles/**/*.{css}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#C1121F",
          50: "#FFFFFF",
          900: "#111111"
        },
        accent: {
          0: "#FFD166",
          1: "#06D6A0"
        }
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem"
      },
      boxShadow: {
        soft: "0 8px 20px rgba(0,0,0,0.08)"
      }
    }
  },
  plugins: []
};

export default config;