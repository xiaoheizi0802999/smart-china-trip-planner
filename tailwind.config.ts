import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        porcelain: "#f7f0e6",
        rice: "#fbf7ef",
        ink: "#171411",
        soot: "#2b2520",
        clay: "#a2684f",
        bamboo: "#496b56",
        moss: "#243d33",
        wine: "#7c2f37",
        gold: "#b89256"
      },
      boxShadow: {
        soft: "0 22px 80px rgba(35, 26, 20, 0.12)",
        lift: "0 18px 45px rgba(36, 61, 51, 0.16)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Noto Serif SC", "Songti SC", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
