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
        background: "#05070A",
        "background-secondary": "#0A0F14",
        "glow-primary": "#00E5B0",
        "glow-secondary": "#00C2FF",
        accent: "#4ADE80",
        "text-primary": "#E5E7EB",
        "text-muted": "#94A3B8",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        "space-grotesk": ["Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        "glow-teal": "0 0 20px rgba(0, 229, 176, 0.4)",
        "glow-blue": "0 0 20px rgba(0, 194, 255, 0.4)",
        "glow-green": "0 0 20px rgba(74, 222, 128, 0.4)",
        "glow-teal-lg": "0 0 40px rgba(0, 229, 176, 0.3), 0 0 80px rgba(0, 229, 176, 0.1)",
        "glow-blue-lg": "0 0 40px rgba(0, 194, 255, 0.3), 0 0 80px rgba(0, 194, 255, 0.1)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,229,176,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,176,0.03) 1px, transparent 1px)",
        "hero-gradient":
          "radial-gradient(ellipse at 50% 50%, rgba(0,229,176,0.08) 0%, transparent 70%)",
        "teal-gradient":
          "linear-gradient(135deg, #00E5B0, #00C2FF)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "rotate-slow": "rotateSlow 20s linear infinite",
        "border-flow": "borderFlow 3s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        rotateSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        borderFlow: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
