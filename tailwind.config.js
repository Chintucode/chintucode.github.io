/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FDFBF7",
        paper: "#F5F0E8",
        ink: "#15130F",
        charcoal: "#211E18",
        royal: "#1D4ED8",
        "royal-deep": "#1E3A8A",
        muted: "#6B655A",
        line: "#1513091a",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        // Perfect Fourth scale (1.333)
        "2xs": "10px",
        meta: "11px",
        sm: "13px",
        base: "16px",
        lg: "21px",
        xl: "28px",
        "2xl": "37px",
        "3xl": "50px",
        "4xl": "67px",
        "5xl": "89px",
        "6xl": "119px",
      },
    },
  },
  plugins: [],
};
