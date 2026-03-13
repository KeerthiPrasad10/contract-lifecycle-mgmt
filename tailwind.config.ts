import type { Config } from "tailwindcss";
const { heroui } = require("@heroui/react");

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "#101011",
        "panel-border": "#282829",
        nxb: {
          surface: "var(--nxb-surface)",
          "surface-2": "var(--nxb-surface-2)",
          "surface-3": "var(--nxb-surface-3)",
          "surface-4": "var(--nxb-surface-4)",
          text: "var(--nxb-text)",
          "text-secondary": "var(--nxb-text-secondary)",
          "text-muted": "var(--nxb-text-muted)",
          "text-disabled": "var(--nxb-text-disabled)",
          "text-inverse": "var(--nxb-text-inverse)",
          "signal-failure": "var(--nxb-signal-failure)",
          "status-ok": "var(--nxb-status-ok)",
          "status-ok-bg": "var(--nxb-status-ok-bg)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        "4xl": "var(--radius-4xl)",
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: {
              50: "#faf5ff",
              100: "#f3e8ff",
              200: "#e9d5ff",
              300: "#d8b4fe",
              400: "#c084fc",
              500: "#a855f7",
              600: "#9333ea",
              700: "#7e22ce",
              800: "#6b21a8",
              900: "#581c87",
              DEFAULT: "#a855f7",
              foreground: "#ffffff",
            },
          },
        },
        dark: {
          colors: {
            primary: {
              50: "#faf5ff",
              100: "#f3e8ff",
              200: "#e9d5ff",
              300: "#d8b4fe",
              400: "#c084fc",
              500: "#a855f7",
              600: "#9333ea",
              700: "#7e22ce",
              800: "#6b21a8",
              900: "#581c87",
              DEFAULT: "#a855f7",
              foreground: "#ffffff",
            },
          },
        },
      },
    }),
  ],
};
export default config;
