import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mocha: {
          DEFAULT: "#6F4E37",
          shade: "#5A3F2C",
          deep: "#4A3324",
          warm: "#8A6347",
          ink: "#2E1F14",
        },
        platinum: {
          DEFAULT: "#E5E4E2",
          highlight: "#F2F1EF",
          muted: "#D5D3D0",
        },
        lavender: {
          DEFAULT: "#E6E0F0",
          muted: "#BDB4CE",
          soft: "rgba(230, 224, 240, 0.16)",
          glow: "rgba(230, 224, 240, 0.38)",
        },
      },
      fontFamily: {
        display: ["var(--font-bevan)", "Alfa Slab One", "serif"],
        script: ["var(--font-yellowtail)", "cursive"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      borderRadius: {
        "3xl": "24px",
        "4xl": "28px",
        "5xl": "32px",
      },
      boxShadow: {
        "depth-card":
          "0 24px 48px -12px rgba(46, 31, 20, 0.44), 0 10px 22px -6px rgba(46, 31, 20, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.72)",
        "depth-mocha":
          "0 22px 46px -12px rgba(46, 31, 20, 0.48), 0 0 28px rgba(230, 224, 240, 0.14), inset 0 1px 0 rgba(229, 228, 226, 0.24)",
        "chrome-btn":
          "0 14px 28px -8px rgba(46, 31, 20, 0.52), 0 0 18px rgba(230, 224, 240, 0.32), inset 0 1.5px 0 rgba(255, 255, 255, 0.88)",
      },
    },
  },
  plugins: [],
};

export default config;
