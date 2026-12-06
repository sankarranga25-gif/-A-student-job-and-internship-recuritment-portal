/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0369A1',
        'primary-dark': '#075985',
        secondary: '#0EA5E9',
        accent: '#16A34A',
        destructive: '#DC2626',
        background: '#F0F9FF',
        foreground: '#0C4A6E',
        card: '#FFFFFF',
        muted: '#E7EFF5',
        border: '#BAE6FD',
      },
      fontFamily: {
        sans: ['Open Sans', 'Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Open Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
