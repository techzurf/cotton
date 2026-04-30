import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef4ff',
          700: '#1e3a8a',
          800: '#1e2f70',
          900: '#16234f'
        }
      }
    }
  },
  plugins: []
};

export default config;
