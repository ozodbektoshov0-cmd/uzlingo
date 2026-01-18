import type { Config } from 'tailwindcss';
const config: Config = {
  darkMode: 'class',
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { green: { 50: '#f0fdf4', 600: '#059669', 700: '#047857', 400: '#4ade80' } } } },
  plugins: [],
};
export default config;
