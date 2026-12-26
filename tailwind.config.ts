import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Older class names still used in the admin panel
        serif: ["var(--font-sans)", "system-ui", "sans-serif"],
        agrandir: ["var(--font-sans)", "system-ui", "sans-serif"],
        "label-caps": ["var(--font-label-caps)", "Optima", "sans-serif"],
        "label-script": ["var(--font-label-script)", "cursive"],
        "label-serif": ["var(--font-label-serif)", "Georgia", "serif"],
      },
      colors: {
        // Taken from the two bottles
        rose: { DEFAULT: "#B87D79", deep: "#8E5257" }, // women's label
        petal: "#F3E6E3", // the same rose, diluted
        ink: { DEFAULT: "#21161B", soft: "#5E4D53" }, // black label
        straw: "#E4DCC6", // perfume in the glass
        brass: { DEFAULT: "#9A6B1C", light: "#E3BC6A" }, // atomiser
        black: "#000000",
        white: "#ffffff",
        gray: {
          50: "#f9f9f9",
          100: "#f3f3f3",
          200: "#e8e8e8",
          300: "#dcdcdc",
          400: "#999999",
          500: "#666666",
          600: "#444444",
          700: "#222222",
          800: "#1a1a1a",
          900: "#111111",
        },
      },
      letterSpacing: {
        normal: "0em",
        wide: "0.05em",
        widest: "0.1em",
      },
    },
  },
  plugins: [],
};
export default config;
