/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        nord0: "#00303f",
        nord1: "#003a4c",
        nord2: "#24525f",
        nord3: "#55696c",
        nord4: "#d8d0bf",
        nord5: "#f4f0e8",
        nord6: "#fbf9f4",
        nord8: "#4fd0d8",
        accent: "#006f79",
        accentDark: "#4fd0d8",
      },
    },
  },
  plugins: [],
}

export default config
