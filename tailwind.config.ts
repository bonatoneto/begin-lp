import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F5EDD9',
        secondary: '#252A61',
        'blue-darker': '#1C2844',
        'reg-light': '#FDF2F7',
        'reg-normal': '#EF7CAF',
        'violet-light': '#DEDFE7',
      },
      textColor: {
        primary: '#2E2E2E'
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(180deg, #000 0%, #06434E 100%)',
        'contact-form': "url('/assets/contact-form/background.svg')"
      },
      boxShadow: {
        'custom-shadow': '0px 8px 12px 0px rgba(9, 30, 66, 0.15)',
      }
    },
  },
  plugins: [],
};
export default config;
