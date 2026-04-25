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
        ink: "#15202b",
        line: "#d8e0e8",
        surface: "#f7f9fb"
      },
      boxShadow: {
        soft: "0 1px 2px rgba(21, 32, 43, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
