/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cherry: {
          50: '#FDF2F4',
          100: '#FCE7EB',
          200: '#F8D2D9',
          300: '#F1A7B5',
          400: '#E67288',
          500: '#D63C5C',
          600: '#BD1E41',
          700: '#9B1B30', // Cherry Primary
          800: '#800020', // Burgundy Deep
          900: '#4C0519',
          950: '#2A020D'
        },
        gold: {
          300: '#F3D98A',
          400: '#E5C05B',
          500: '#D4AF37',
          600: '#C58F42',
          700: '#A6732E',
        },
        cream: {
          50: '#FCFBF8',
          100: '#F7F4EC',
          200: '#EFE9DD',
          300: '#E3DAC9',
        },
        dark: {
          800: '#211E1D',
          900: '#171514',
          950: '#0F0E0D'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Lato', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
        'elevated': '0 20px 40px -10px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      }
    },
  },
  plugins: [],
}
