import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        radiograph: { DEFAULT: "#0B1B45", 800: "#14285E", 700: "#1D3678" },
        film: { DEFAULT: "#CFE2FF", 50: "#EFF5FF", 100: "#DFECFF" },
        clinic: "#FFFFFF",
        marigold: { DEFAULT: "#FFB22E", 600: "#F59E0B" },
        ward: { DEFAULT: "#0B5FE8", 600: "#0952CC", 700: "#0744AB", 50: "#E8F1FF" },
        signal: { DEFAULT: "#D62839", 600: "#B81F2F", 50: "#FDECEE" },
        slate: { ...colors.slate, DEFAULT: "#334155" },
      },
      fontFamily: {
        display: ["var(--font-anek)", "system-ui", "sans-serif"],
        gujarati: ["var(--font-anek-gujarati)", "sans-serif"],
        sans: ["var(--font-public-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        body: ["17px", { lineHeight: "1.65" }],
        "body-lg": ["18px", { lineHeight: "1.65" }],
      },
      borderRadius: {
        lightbox: "32px",
        card: "22px",
        input: "14px",
      },
      maxWidth: {
        site: "1200px",
        prose: "70ch",
        read: "68ch",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        marquee: "marquee 70s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
