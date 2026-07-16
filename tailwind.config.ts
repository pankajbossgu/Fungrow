import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'] },
      colors: { brand: { 50: '#DCFCE7', 100: '#BBF7D0', 500: '#22C55E', 600: '#16A34A', 700: '#15803D' } },
      boxShadow: { glow: '0 18px 60px rgba(34,197,94,.28)', soft: '0 18px 60px rgba(15,23,42,.08)' },
      backgroundImage: { grid: 'linear-gradient(to right, rgba(34,197,94,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,197,94,.08) 1px, transparent 1px)' }, keyframes: { float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-18px)' } } }, animation: { float: 'float 7s ease-in-out infinite' }
    }
  },
  plugins: [],
};
export default config;
