import type { Config } from 'tailwindcss';
const config: Config = { darkMode: 'class', content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: { 50: '#f0fdf4', 100: '#dcfce7', 500: '#22C55E', 600: '#16a34a', 950: '#052e16' } }, boxShadow: { glow: '0 0 80px rgba(34,197,94,.28)' }, backgroundImage: { grid: 'linear-gradient(to right, rgba(148,163,184,.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,.14) 1px, transparent 1px)' } } }, plugins: [] };
export default config;
