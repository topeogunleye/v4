import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-inter)', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 900: '#0b1220', 800: '#0f172a' },
        accent: { DEFAULT: '#5eead4', dim: 'rgba(94,234,212,0.1)' },
      },
    },
  },
  plugins: [],
};

export default config;
