import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B1424",
          900: "#14223C",
          800: "#1D3052",
          700: "#243A5E",
        },
        steel: "#7A9CCB",
        ice: "#C9D9F0",
        platinum: "#E5E4E2",
      },
      fontFamily: {
        display: [
          "var(--font-space-grotesk)",
          "var(--font-devanagari)",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "var(--font-inter)",
          "var(--font-devanagari)",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "glass-pill":
          "0 12px 36px -8px rgba(11, 20, 36, 0.55), inset 0 1px 0 rgba(229, 228, 226, 0.24)",
        "depth-card":
          "0 24px 60px -16px rgba(11, 20, 36, 0.55), 0 4px 16px -4px rgba(11, 20, 36, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
