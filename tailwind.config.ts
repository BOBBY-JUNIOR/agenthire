import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#050d1a",
        panel: "#091525",
        electric: "#3b82f6",
        verified: "#10b981",
        withheld: "#ef4444",
        amberline: "#f59e0b"
      },
      boxShadow: {
        glow: "0 0 40px rgba(59, 130, 246, 0.25)",
        "green-glow": "0 0 32px rgba(16, 185, 129, 0.22)"
      },
      animation: {
        "feed-scroll": "feedScroll 18s linear infinite",
        "soft-pulse": "softPulse 2.8s ease-in-out infinite",
        redact: "redact 3s ease-in-out infinite",
        "scan-line": "scanLine 2.7s ease-in-out infinite"
      },
      keyframes: {
        feedScroll: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" }
        },
        softPulse: {
          "0%, 100%": { opacity: "0.68", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.035)" }
        },
        redact: {
          "0%, 35%": { transform: "scaleX(0)", opacity: "0" },
          "48%, 100%": { transform: "scaleX(1)", opacity: "1" }
        },
        scanLine: {
          "0%": { transform: "translateY(-110%)", opacity: "0" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateY(110%)", opacity: "0" }
        }
      }
    }
  },
  plugins: []
};

export default config;
