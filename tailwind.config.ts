import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#7c00ff",
          secondary: "#ff3c3c",
          accent: "#00d4ff",
          dark: "#070709",
          surface: "#0f0f14",
          border: "#1a1a2e",
          muted: "#3a3a5c",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
