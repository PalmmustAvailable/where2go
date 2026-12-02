/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: '#1A1A1A', paper: '#FAFAFA', teal: '#0D9488', coral: '#F97316' },
    fontFamily: { sans: ['Plus Jakarta Sans', 'Anuphan', 'sans-serif'], thai: ['Anuphan', 'sans-serif'] },
    borderRadius: { '2xl': '16px' }
  }},
  plugins: []
}