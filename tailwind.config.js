/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/screens/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Seuil unique de la maquette : en dessous, version mobile (tablettes comprises).
      screens: { bureau: '1081px' },
      maxWidth: { site: '1440px' },
      fontFamily: { sans: ['var(--font-archivo)', 'Arial', 'sans-serif'] },
    },
  },
  plugins: [],
};
