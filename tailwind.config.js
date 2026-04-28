/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        primary: "#00FFFF",
        accent: "#00FFFF",
        night: "#080808",
        panel: "#111111",
        slatetext: "#FAFAFA",
        secondary: "#E4E4E7",
      },
      fontFamily: {
        sans: ["Outfit", "Roboto Mono", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 0 0 1px rgba(39,39,42,0.9)",
        glow: "0 0 0 1px rgba(0,255,255,0.6), 0 0 24px rgba(0,255,255,0.18)",
      },
    },
  },
  plugins: [],
};
