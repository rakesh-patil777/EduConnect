import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        manrope: ["var(--font-manrope)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        background: "#e8f5e9", // pastel green
        surface: {
          lowest: "#ffffff",
          low: "#c8e6c9",
          DEFAULT: "#e8f5e9",
          high: "#a5d6a7",
          highest: "#81c784",
          bright: "#ffffff",
          variant: "#66bb6a",
          tint: "#1b5e20", // dark green text
        },
        primary: {
          DEFAULT: "#1b5e20",
          container: "#003300",
        },
        secondary: {
          DEFAULT: "#ffb300",
          container: "#c68400",
        },
        tertiary: {
          DEFAULT: "#00897b",
          container: "#005b4f",
        },
        outline: {
          DEFAULT: "#a5d6a7",
          variant: "#81c784",
        },
        on: {
          surface: {
            DEFAULT: "#1b5e20",
            variant: "#2e7d32",
          },
        },
      },
      backgroundImage: {
        "gradient-glass": "linear-gradient(45deg, rgba(255,255,255,0.4) 0%, rgba(200,230,201,0.4) 100%)",
      },
      boxShadow: {
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.1)",
        "glass-sm": "0 4px 16px 0 rgba(0, 0, 0, 0.05)",
        "glow": "0 0 15px 0 rgba(27, 94, 32, 0.5)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        }
      }
    },
  },
  plugins: [],
};

export default config;
