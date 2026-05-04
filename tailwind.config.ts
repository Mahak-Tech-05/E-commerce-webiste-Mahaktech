import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './scenes/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#060710',
        accent: '#66d1ff',
        glow: '#95ecff'
      },
      boxShadow: {
        glow: '0 0 30px rgba(102, 209, 255, 0.45)'
      }
    }
  },
  plugins: []
};

export default config;
