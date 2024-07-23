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
        secondary: '#252A61'
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(180deg, #000 0%, #06434E 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
