/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(240, 10%, 4%)',
        'surface': 'hsl(240, 10%, 8%)',
        'primary': 'hsl(142, 76%, 36%)',
        'accent': 'hsl(142, 76%, 50%)',
        'success': 'hsl(120, 60%, 40%)',
        'error': 'hsl(0, 70%, 50%)',
        'text-light': 'hsl(240, 5%, 85%)',
        'text-dark': 'hsl(240, 10%, 20%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '28px',
        '2xl': '36px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'button': '0 4px 12px hsla(142, 76%, 36%, 0.2)',
      },
    },
  },
  plugins: [],
}