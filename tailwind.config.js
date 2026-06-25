/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        black:   '#08080a',
        surface: '#0f0f12',
        card:    '#141418',
        border:  '#1e1e24',
        dim:     '#28282e',
        grey:    '#48485a',
        muted:   '#78788a',
        light:   '#c0c0cc',
        chalk:   '#f0efed',
        orange: {
          DEFAULT: '#f97316',
          400:     '#fb923c',
          600:     '#ea580c',
          dim:     'rgba(249,115,22,0.15)',
          glow:    'rgba(249,115,22,0.25)',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}

