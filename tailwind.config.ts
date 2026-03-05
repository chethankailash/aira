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
        "fairy-pink": "#ff6b9d",
        "fairy-deep-pink": "#e91e8c",
        "fairy-gold": "#f4c542",
        "fairy-purple": "#9b5de5",
        "fairy-green": "#4a9e5c",
        "fairy-cream": "#fff9f0",
        "fairy-light-pink": "#fde8f0",
      },
      fontFamily: {
        script: ["var(--font-dancing-script)"],
        nunito: ["var(--font-nunito)"],
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        float: "float 3s ease-in-out infinite",
        twinkle: "twinkle 2s ease-in-out infinite",
        "bounce-slow": "bounce-icon 2s ease-in-out infinite",
        sway: "sway 3s ease-in-out infinite",
        fly: "fly 5s ease-in-out infinite",
        "pulse-border": "pulse-border 2s ease-in-out infinite",
        "fade-in-down": "fadeInDown 1s ease both",
        "fade-in-up": "fadeInUp 1s ease 0.3s both",
      },
      keyframes: {
        shimmer: { to: { backgroundPosition: "200% center" } },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-5deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.5)" },
        },
        "bounce-icon": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-5deg)" },
          "50%": { transform: "rotate(5deg)" },
        },
        fly: {
          "0%": { transform: "translate(0, 0) rotate(0deg)" },
          "25%": { transform: "translate(30px, -40px) rotate(10deg)" },
          "50%": { transform: "translate(-20px, -20px) rotate(-5deg)" },
          "75%": { transform: "translate(40px, 10px) rotate(15deg)" },
          "100%": { transform: "translate(0, 0) rotate(0deg)" },
        },
        "pulse-border": {
          "0%, 100%": { borderColor: "rgba(255,215,0,0.5)", boxShadow: "0 0 10px rgba(255,215,0,0.3)" },
          "50%": { borderColor: "rgba(255,107,157,0.8)", boxShadow: "0 0 20px rgba(255,107,157,0.5)" },
        },
        fadeInDown: {
          from: { opacity: "0", transform: "translateY(-30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
