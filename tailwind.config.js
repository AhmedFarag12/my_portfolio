/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Values for both themes live in src/index.css
        paper: token("paper"),
        ink: { DEFAULT: token("ink"), soft: token("ink-soft") },
        platform: token("platform"),
        rule: token("rule"),
        terminus: token("terminus"),
        // Metro lines
        laravel: token("laravel"),
        nest: token("nest"),
        devops: token("devops"),
      },
      fontFamily: {
        sans: ["'Hanken Grotesk'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        arrive: {
          "0%": { opacity: "0", transform: "scale(0)" },
          "70%": { opacity: "1", transform: "scale(1.15)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        arrive: "arrive 0.4s ease-out backwards",
      },
    },
  },
  plugins: [],
};
