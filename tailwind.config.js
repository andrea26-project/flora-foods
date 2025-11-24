/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coral: "#fb7185",
        lemon: "#fde047",
        mint: "#99f6e4",
        skyish: "#60a5fa",
        lilac: "#c084fc"
      },
      fontFamily: {
        sans: ["Inter","ui-sans-serif","system-ui","-apple-system","Segoe UI","Roboto","Noto Sans","sans-serif"]
      }
    },
  },
  plugins: [],
}