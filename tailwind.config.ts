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
        nova: {
          black: {
            DEFAULT: "#050608",
            2: "#080C13",
            3: "#0B1220",
          },
          deep: {
            DEFAULT: "#071B42",
            2: "#0C2F68",
            3: "#104A9B",
          },
          electric: {
            DEFAULT: "#1266D8",
            2: "#176BFF",
            3: "#368CFF",
          },
          light: {
            DEFAULT: "#6BAAFF",
            2: "#A8D2FF",
            3: "#DCEBFF",
          },
          white: {
            DEFAULT: "#FFFFFF",
            soft: "#F7F9FC",
          },
          text: {
            primary: "#FFFFFF",
            secondary: "#DCE8F8",
            muted: "#68768C",
            dark: "#0A1425",
          },
        },
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "nova-glow": "0 0 80px -20px rgba(23, 107, 255, 0.45)",
        "nova-card": "0 24px 80px -12px rgba(7, 27, 66, 0.6)",
      },
      animation: {
        "gradient-shift": "gradient-shift 12s ease-in-out infinite alternate",
      },
      keyframes: {
        "gradient-shift": {
          "0%": { transform: "translate(0%, 0%) scale(1)" },
          "100%": { transform: "translate(2%, 3%) scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;