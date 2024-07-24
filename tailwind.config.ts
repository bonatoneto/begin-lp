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
        'reg-normal': '#EF7CAF'
      },
      textColor: {
        primary: '#2E2E2E'
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(180deg, #000 0%, #06434E 100%)',
        'contact-form': "url('/assets/contact-form/background.svg')"
      },
    },
  },
  plugins: [],
};
export default config;
