import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Lilita One"', 'cursive', 'sans-serif'],
        playful: ['Fredoka', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        puerto: {
          purple: '#5E1E74',
          'purple-deep': '#2B0A38',
          'purple-card': '#360E45',
          'purple-title': '#6B116B',
          magenta: '#DA0F84',
          'magenta-title': '#D21490',
          yellow: '#FABB0B',
          'yellow-btn': '#F9BD03',
          coral: '#F26532',
          lavender: '#FEF0FF',
          blush: '#FAF0F8',
          sky: '#1AA3E8',
          green: '#6DB344',
          dark: '#1E1E1E',
        },
      },
    },
  },
  plugins: [],
};

export default config;
