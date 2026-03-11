/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
        sans: ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ctp: {
          base: 'rgb(var(--ctp-base) / <alpha-value>)',
          crust: 'rgb(var(--ctp-crust) / <alpha-value>)',
          text: 'rgb(var(--ctp-text) / <alpha-value>)',
          subtext0: 'rgb(var(--ctp-subtext0) / <alpha-value>)',
          surface0: 'rgb(var(--ctp-surface0) / <alpha-value>)',
          surface1: 'rgb(var(--ctp-surface1) / <alpha-value>)',
          surface2: 'rgb(var(--ctp-surface2) / <alpha-value>)',
          peach: 'rgb(var(--ctp-peach) / <alpha-value>)',
          blue: 'rgb(var(--ctp-blue) / <alpha-value>)',
          green: 'rgb(var(--ctp-green) / <alpha-value>)',
          yellow: 'rgb(var(--ctp-yellow) / <alpha-value>)',
          red: 'rgb(var(--ctp-red) / <alpha-value>)',
          mauve: 'rgb(var(--ctp-mauve) / <alpha-value>)',
          lavender: 'rgb(var(--ctp-lavender) / <alpha-value>)',
          sky: 'rgb(var(--ctp-sky) / <alpha-value>)',
          purple: 'rgb(var(--ctp-purple) / <alpha-value>)',
        }
      }
    },
  },
  plugins: [],
}
