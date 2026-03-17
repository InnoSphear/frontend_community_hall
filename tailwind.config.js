import { defineConfig } from 'tailwindcss';

export default defineConfig({
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx,css}'],
  theme: {
    extend: {
      colors: {
        'tarunai-black': '#030303',
        'tarunai-gold': '#d4af37',
        'tarunai-cream': '#f8f3ec'
      },
      backdropBlur: {
        '4xl': '40px'
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Times New Roman', 'serif']
      }
    }
  }
});
