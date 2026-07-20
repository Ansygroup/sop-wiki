import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1c1f1d",
        stone: "#969A95",
        sage: "#B3C7B9",
        mist: "#EDEFE9",
        paper: "#F7F8F5",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28,31,29,0.04), 0 8px 24px rgba(28,31,29,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
