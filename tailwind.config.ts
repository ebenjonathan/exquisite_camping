/** @type {import('tailwindcss').Config} */
// Design tokens: see DESIGN.md.
module.exports = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: { 50: '#FBF8F2', 100: '#F4EDE1', 200: '#E9DCC6', 300: '#D8C5A4' },
        ink: { 900: '#1C1F17', 700: '#3A3F33', 500: '#5E6352', 300: '#9A9C8E' },
        bush: { 900: '#17241B', 800: '#22352A', 600: '#3D5743', 100: '#E3E9DF' },
        ember: { 700: '#8C3518', 600: '#A8411F', 500: '#C4562D', 100: '#F7E3D7' },
        earth: { 600: '#7A5B3E' },
        line: '#E3D8C5',
        // Legacy template aliases, still used by the blog components.
        // They point at the new palette so older markup stays on-brand.
        green: { 50: '#A8411F', 90: '#22352A' },
        gray: { 10: '#E3D8C5', 20: '#9A9C8E', 30: '#5E6352', 50: '#3A3F33', 90: '#1C1F17' },
        orange: { 50: '#C4562D' },
        blue: { 70: '#1C1F17' },
        yellow: { 50: '#C9A227' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      screens: { xs: '400px', '3xl': '1680px' },
      boxShadow: {
        float: '0 18px 50px -20px rgba(28, 31, 23, 0.35)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        in: 'cubic-bezier(0.55, 0, 1, 0.45)',
      },
      maxWidth: { shell: '1320px' },
      borderColor: { DEFAULT: '#E3D8C5' },
    },
  },
  plugins: [],
}
