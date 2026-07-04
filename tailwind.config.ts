import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Vazirmatn", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        paper: { DEFAULT: "#EEF3EE", dark: "#0E1210" },
        surface: { DEFAULT: "#FFFFFF", dark: "#181D19" },
        ink: { DEFAULT: "#131914", dark: "#ECF2EE" },
        inkSoft: { DEFAULT: "#5C6960", dark: "#93A29A" },
        line: { DEFAULT: "#DCE6DC", dark: "#262E28" },
        accent: { DEFAULT: "#FF3D6E", soft: "#FF6B87" },
        target: { DEFAULT: "#0F7A5A", bg: "#E4F2EA", bgDark: "#103227" },
        led: { DEFAULT: "#12241D", dark: "#06110C" },
      },
      borderRadius: {
        card: "20px",
        sheet: "22px",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgb(19 25 20 / 0.18)",
        cardDark: "0 10px 30px -10px rgb(0 0 0 / 0.55)",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 0.5s ease both",
        slideUp: "slideUp 0.28s cubic-bezier(.2,.8,.2,1) both",
        fadeIn: "fadeIn 0.2s ease both",
      },
    },
  },
  plugins: [],
} satisfies Config;
