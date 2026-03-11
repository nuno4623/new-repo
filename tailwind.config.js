/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#191970',
        cream: '#FDF8EE',
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(253, 248, 238, 0.12), 0 10px 30px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [],
};
