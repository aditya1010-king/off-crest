import type { Config } from "tailwindcss";

// Brand tokens live here so every component pulls the same values —
// no hardcoded hex codes scattered across the codebase.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0C",
        charcoal: {
          DEFAULT: "#18171B",
          light: "#221F24",
        },
        paper: {
          DEFAULT: "#F3F0E8",
          dim: "#D8D3C6",
        },
        crest: {
          red: "#E31E24",
          "red-dark": "#A8121A",
        },
        blue: "#2E67F8",
        yellow: "#FFC93C",
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        panel: "6px 6px 0px #0A0A0C",
        "panel-hover": "10px 10px 0px #E31E24",
      },
      keyframes: {
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        floatY: "floatY 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
