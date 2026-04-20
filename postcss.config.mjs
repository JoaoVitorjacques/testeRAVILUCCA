/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'savana-orange': '#E67E22',
        'savana-yellow': '#F1C40F',
        'savana-brown': '#3E2723',
        'savana-bg': '#FFF9E3',
      },
    },
  },
  plugins: [],
};