/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        AuraPastels: {
          lilac: "#DCCEFF",
          iris: "#B9C9FF",
          sky: "#D8F1FF",
          teal: "#C7F3EA",
          mint: "#E7FFF8",
          blush: "#FFE7F2",
          cloud: "#F8F9FF",
          ink: "#334155",
          glow: "#8B8CF8",
        },
      },
      boxShadow: {
        aura: "0 24px 80px rgba(139, 140, 248, 0.16)",
        soft: "0 10px 30px rgba(148, 163, 184, 0.14)",
      },
      backgroundImage: {
        "aura-gradient":
          "radial-gradient(circle at top left, rgba(220, 206, 255, 0.95), transparent 36%), radial-gradient(circle at top right, rgba(199, 243, 234, 0.88), transparent 30%), linear-gradient(180deg, #f8f9ff 0%, #fdfcff 100%)",
        "campus-gradient":
          "radial-gradient(circle at top left, rgba(220, 206, 255, 0.95), transparent 30%), radial-gradient(circle at 85% 15%, rgba(216, 241, 255, 0.85), transparent 26%), radial-gradient(circle at bottom right, rgba(199, 243, 234, 0.72), transparent 28%), linear-gradient(180deg, #f5f7ff 0%, #fcfdff 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(139, 140, 248, 0.25)" },
          "50%": { boxShadow: "0 0 24px rgba(139, 140, 248, 0.35)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["'Nunito'", "ui-sans-serif", "system-ui"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
