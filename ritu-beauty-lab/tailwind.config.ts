import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Minimal set actually used in components/styles
        wine: {
          700: '#be185d',
          800: '#9d174d',
        },
        rose: {
          100: '#ffe4e6',
          400: '#fb7185',
          600: '#e11d48',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 4px 20px rgba(76, 0, 39, 0.15)',
        'luxury-lg': '0 8px 32px rgba(76, 0, 39, 0.2)',
      },
      borderRadius: {
        'luxury': '16px',
        'luxury-lg': '24px',
      }
    },
  },
  plugins: [],
};
export default config;



