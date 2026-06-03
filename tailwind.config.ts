import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#030407",
        panel: "rgba(9, 14, 24, 0.72)",
        cyanx: "#35f7ff",
        violetx: "#9b5cff",
        greenx: "#45ff9a",
        spacex: "#9aa9c7"
      },
      fontFamily: {
        sans: ["Times New Roman", "Times", "serif"],
        display: ["Times New Roman", "Times", "serif"],
        mono: ["Times New Roman", "Times", "serif"]
      },
      boxShadow: {
        neon: "0 0 32px rgba(53, 247, 255, 0.28)",
        violet: "0 0 38px rgba(155, 92, 255, 0.24)",
        soft: "0 18px 50px rgba(15, 23, 42, 0.10)"
      },
      backgroundImage: {
        "grid-field":
          "linear-gradient(rgba(53,247,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(53,247,255,.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
