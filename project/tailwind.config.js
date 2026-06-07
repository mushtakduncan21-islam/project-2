/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        tdg: {
          navy: '#1a2744',
          'navy-dark': '#111a2e',
          blue: '#4a9eca',
          'blue-light': '#6ec4e8',
          'blue-dark': '#3a84ad',
          slate: '#64748b',
        },
      },
    },
  },
  plugins: [],
};
