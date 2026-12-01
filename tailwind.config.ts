import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        leaf: {
          50: '#f3f8f2',
          100: '#d9f0dc',
          200: '#d6e4d8',
          400: '#6fcf8f',
          600: '#2f7d4a',
          900: '#1d2b21',
        },
        bark: {
          700: '#2a3a2f',
          800: '#18241c',
          900: '#0f1712',
        },
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
