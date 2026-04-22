import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        abyss: {
          DEFAULT: "#0A0E1A",
          light: "#111827",
        },
        deep: {
          DEFAULT: "#131B2E",
          soft: "#1A2340",
          hover: "#1E2A4A",
        },
        shark: {
          DEFAULT: "#8B5CF6",
          deep: "#7C3AED",
          soft: "#A78BFA",
          glow: "#C4B5FD",
          neon: "#C084FC",
        },
        ocean: {
          DEFAULT: "#0EA5E9",
          deep: "#0369A1",
          soft: "#38BDF8",
          mute: "#1E3A5F",
        },
        cyan: {
          DEFAULT: "#22D3EE",
          soft: "#67E8F9",
          glow: "#A5F3FC",
        },
        magenta: {
          DEFAULT: "#EC4899",
          soft: "#F472B6",
        },
        steel: {
          DEFAULT: "#94A3B8",
          dark: "#64748B",
          light: "#CBD5E1",
        },
        foam: {
          DEFAULT: "#E2E8F0",
          soft: "#F1F5F9",
          white: "#F8FAFC",
        },
      },
      fontFamily: {
        display: ["var(--font-geist)", "system-ui", "sans-serif"],
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(139,92,246,0.04), 0 0 0 1px rgba(139,92,246,0.08)",
        "card-hover":
          "0 2px 0 rgba(139,92,246,0.06), 0 20px 40px -20px rgba(10,14,26,0.5), 0 0 0 1px rgba(139,92,246,0.15)",
        "card-today":
          "0 4px 0 rgba(139,92,246,0.1), 0 30px 60px -20px rgba(10,14,26,0.6), 0 0 0 1px rgba(139,92,246,0.3)",
        glow: "0 0 20px rgba(139,92,246,0.15), 0 0 60px rgba(139,92,246,0.05)",
        "glow-cyan":
          "0 0 20px rgba(34,211,238,0.15), 0 0 60px rgba(34,211,238,0.05)",
        "glow-intense":
          "0 0 30px rgba(139,92,246,0.2), 0 0 80px rgba(139,92,246,0.08), 0 20px 60px -20px rgba(10,14,26,0.6)",
      },
      keyframes: {
        "stamp-in": {
          "0%": { transform: "scale(0.6) rotate(-18deg)", opacity: "0" },
          "60%": { transform: "scale(1.15) rotate(4deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(-6deg)", opacity: "1" },
        },
        "strike-in": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "float-up": {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        wave: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "breathe": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(20px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      animation: {
        "stamp-in":
          "stamp-in 480ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "strike-in":
          "strike-in 300ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "float-up": "float-up 280ms ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        wave: "wave 8s linear infinite",
        breathe: "breathe 4s ease-in-out infinite",
        "slide-in-right": "slide-in-right 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
