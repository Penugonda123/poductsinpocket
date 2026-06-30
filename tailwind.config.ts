import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d"
        },
        limegold: "#f8d95b",
        ink: "#152017"
      },
      boxShadow: {
        soft: "0 16px 50px rgba(21, 32, 23, 0.10)",
        line: "0 1px 0 rgba(21, 32, 23, 0.08)"
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(248,217,91,0.30), transparent 30%), radial-gradient(circle at 85% 10%, rgba(34,197,94,0.22), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
