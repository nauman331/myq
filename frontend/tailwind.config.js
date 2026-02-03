/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#F6F8FB',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        'accent-blue': '#2563EB',
      },
    },
  },
  plugins: [],
};
