import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          light: "#2A3D6B",
          dark: "#0F1A30",
        },
        amber: {
          DEFAULT: "#D4A24E",
          light: "#E8C07A",
          dark: "#B8862E",
        },
        sand: {
          DEFAULT: "#FAF6F1",
          dark: "#EDE4D8",
        },
      },
    },
  },
  plugins: [],
};
export default config;
