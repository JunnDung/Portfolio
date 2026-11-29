/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F1EFE9',
        paperSoft: '#F6F5F0',
        obsidian: '#080808',
        ink: '#0D0D0D',
        inkMuted: '#575754',
        inkLight: '#F3F3F3',
        inkLightMuted: '#A1A19B',
        brand: '#D83320',
        brandDeep: '#B31200',
        brandSoft: '#FF5440',
        gold: '#FFC800',
        line: '#DCDAD3',
        lineDark: 'rgba(243, 243, 243, 0.12)',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Be Vietnam Pro"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        hand: ['"Patrick Hand"', '"Be Vietnam Pro"', 'cursive'],
      },
      letterSpacing: {
        tightest: '-0.055em',
        editorial: '-0.03em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
        snap: 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
};
