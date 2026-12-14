import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        editorial: {
          bg: "#F7F7F5",
          surface: "#FFFFFF",
          muted: "#EFECE6",
          ink: "#0B0D12",
          crimson: "#C81E2B",
          "crimson-bright": "#DC2626",
          "crimson-dark": "#991B1B",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        poster: ["var(--font-poster)", "Impact", "Arial Narrow", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        studio:
          "0 16px 40px -16px rgba(11, 13, 18, 0.1), 0 2px 10px -2px rgba(11, 13, 18, 0.04)",
        "studio-lg":
          "0 26px 60px -18px rgba(11, 13, 18, 0.14), 0 8px 24px -8px rgba(11, 13, 18, 0.06)",
        "studio-card":
          "0 12px 32px -12px rgba(11, 13, 18, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
        crimson: "0 16px 36px -12px rgba(200, 30, 43, 0.35)",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-reverse": "marquee-reverse 32s linear infinite",
        "float-slow": "floatSlow 7s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
