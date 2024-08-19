import { plugin } from "postcss";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    './src/slices/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        '3xl': '1920px',
      },
      colors: {
        primary: '#F5EDD9',
        secondary: '#252A61',
        'blue-normal': '#5073C2',
        'blue-darker': '#1C2844',
        'reg-light': '#FDF2F7',
        'reg-normal': '#EF7CAF',
        'red-darker': '#542B3D',
        'violet-light': '#DEDFE7',
      },
      textColor: {
        primary: '#2E2E2E',
        'red-darker': '#542B3D',
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(180deg, #000 0%, #06434E 100%)',
        'contact-form': "url('/assets/contact-form/background.svg')"
      },
      boxShadow: {
        'custom-shadow': '0px 8px 12px 0px rgba(9, 30, 66, 0.15)',
      },
      animation: {
        'marquee': 'marquee 60s linear infinite',
        'float': 'float 5s ease-in-out infinite',
        'float-horizontal': 'float-horizontal 5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-400%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-horizontal': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
