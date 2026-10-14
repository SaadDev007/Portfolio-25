import type { Config } from "tailwindcss";

// Design tokens from design-reference/DESIGN.md ("Cybernetic Precision").
// The prose "Core Swatches" are the source of truth.
const config: Config = {
  // hover: styles only apply on devices that can hover, so cards don't get
  // stuck in their lifted/glowing state after a tap on touch screens.
  future: {
    hoverOnlyWhenSupported: true
  },
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#06f906",
          muted: "#008f11",
          deep: "#003b00"
        },
        "background-light": "#f5f8f5",
        "background-dark": "#000000",
        canvas: "#000000",
        surface: {
          DEFAULT: "#0a0f0a",
          hover: "#111a11",
          terminal: "#050705"
        },
        line: {
          DEFAULT: "rgba(6, 249, 6, 0.18)",
          strong: "rgba(6, 249, 6, 0.55)"
        },
        ink: {
          DEFAULT: "#e6ffe6",
          muted: "#7a9a7a",
          faint: "#4d664d"
        }
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        sans: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"]
      },
      fontSize: {
        display: ["56px", { lineHeight: "64px", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-mobile": ["36px", { lineHeight: "44px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["40px", { lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: "600" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-sm": ["18px", { lineHeight: "26px", letterSpacing: "0", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", letterSpacing: "0", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "400" }],
        "terminal-code": ["14px", { lineHeight: "22px", letterSpacing: "-0.01em", fontWeight: "400" }],
        "label-lg": ["13px", { lineHeight: "18px", letterSpacing: "0.04em", fontWeight: "500" }],
        "label-md": ["11px", { lineHeight: "16px", letterSpacing: "0.06em", fontWeight: "500" }],
        "label-sm": ["10px", { lineHeight: "14px", letterSpacing: "0.08em", fontWeight: "600" }]
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        card: "12px",
        tag: "6px"
      },
      spacing: {
        gutter: "1.5rem",
        "gutter-mobile": "1rem"
      },
      boxShadow: {
        glow: "0 0 20px rgba(6, 249, 6, 0.15), inset 0 0 12px rgba(6, 249, 6, 0.05)",
        "glow-btn": "0 0 24px rgba(6, 249, 6, 0.45)",
        focus: "0 0 0 1px #000000, 0 0 0 2px #06f906, 0 0 10px rgba(6, 249, 6, 0.4)"
      },
      maxWidth: {
        rail: "1280px"
      }
    }
  },
  plugins: []
};

export default config;
