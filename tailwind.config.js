export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // brand/gold are still used by the admin panel, so they stay as they were.
      colors: { brand: { DEFAULT: '#123A73', dark: '#0B2345' }, gold: '#F5C400', ink: '#172033', page: '#F8FAFC' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['"Playfair Display"', 'Georgia', 'serif'] },
    },
  },
  plugins: [],
};
