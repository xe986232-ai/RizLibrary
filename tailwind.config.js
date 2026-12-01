/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
          dim: "rgb(var(--ink-dim) / <alpha-value>)",
          solid: "#0B0A10",
        },
        base: {
          DEFAULT: "rgb(var(--base) / <alpha-value>)",
          elevated: "rgb(var(--base-elevated) / <alpha-value>)",
          line: "rgb(var(--base-line) / <alpha-value>)",
        },
      },
      fontFamily: {
        // Outfit: font utama (judul + isi)
        display: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-outfit)", "sans-serif"],
        // Unbounded: khusus judul hero
        hero: ["var(--font-hero)", "sans-serif"],
        // Space Grotesk: label/tag aksen kecil
        accent: ["var(--font-accent)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
