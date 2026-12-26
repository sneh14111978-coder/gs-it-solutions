import type { Config } from "tailwindcss";

// Every colour resolves to a CSS variable declared in src/app/globals.css so that
// light/dark switching and rebranding happen in one place.
const rgb = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem" },
    extend: {
      colors: {
        primary: { DEFAULT: rgb("primary"), foreground: rgb("primary-foreground") },
        accent: rgb("primary-text"), // AA-safe version of the accent for small text on light backgrounds
        ink: rgb("ink"),
        paper: rgb("paper"),
        surface: rgb("surface"),
        muted: rgb("muted"),
        success: rgb("success"),
        danger: rgb("danger"),
        inverse: { DEFAULT: rgb("inverse"), foreground: rgb("inverse-foreground") },
        border: "var(--border)",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["clamp(3rem, 8vw, 7rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        h2: ["clamp(2rem, 5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h3: ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        card: "16px",
        media: "24px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,.06), 0 12px 32px rgba(0,0,0,.08)",
        lift: "0 2px 4px rgba(0,0,0,.08), 0 20px 48px rgba(0,0,0,.14)",
      },
      maxWidth: { content: "1200px", wide: "1440px" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "acc-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "acc-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        scrollcue: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        scrollcue: "scrollcue 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
