import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#060b16",
        card: "#0d1527",
        card2: "#111c31",
        accent: "#3fe0ff",
        accent2: "#ffe45c",
        muted: "#9fb3d1",
        danger: "#ff6b6b",
        success: "#6fe0a7"
      }
    }
  },
  plugins: []
};

export default config;
