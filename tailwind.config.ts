import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        nium: {
          blue: '#24BAD6',
          black: '#000000',
          'mid-gray': '#494948',
          gray: '#8F8F8C',
          'light-gray': '#F0F0F0',
          white: '#FFFFFF',
        },
        visa: { DEFAULT: '#1A1F71' },
        mc: { DEFAULT: '#EB001B' },
        thredd: { DEFAULT: '#24BAD6' },
        fis: { DEFAULT: '#F59E0B' },
        status: {
          live: '#22C55E',
          'in-progress': '#F59E0B',
          terminated: '#EF4444',
          decommissioning: '#F97316',
        },
      },
      boxShadow: {
        card: '0 18px 60px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
