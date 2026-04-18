import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        foreground: "#f5f7ff",
        surface: {
          900: "#0b1020",
          800: "#11182d",
          700: "#18233e",
        },
        line: "#21304e",
        primary: {
          DEFAULT: "#28a8ff",
          400: "#63c3ff",
          500: "#28a8ff",
          600: "#0e84da",
        },
        success: "#28d17c",
        warning: "#f5b014",
        danger: "#ff5d73",
        muted: "#8fa1c7",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(40,168,255,0.3), 0 0 24px rgba(40,168,255,0.2)",
        card: "0 20px 70px rgba(0,0,0,0.28)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(40,168,255,0.18), transparent 30%), radial-gradient(circle at top right, rgba(24,35,62,0.8), transparent 30%)",
      },
      borderRadius: {
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
