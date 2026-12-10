/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FAF9F6',
          100: '#F4F1EA',
          200: '#E8E2D5',
          300: '#D6CCBA',
        },
        charcoal: {
          950: '#121210',
          900: '#1C1B18',
          800: '#2A2824',
          700: '#3D3A34',
          600: '#57534A',
        },
        concrete: {
          100: '#EBEAE6',
          200: '#D4D2CC',
          300: '#B5B2AA',
          400: '#8F8B82',
          500: '#6B675F',
        },
        earth: {
          terracotta: '#A65D43',
          ochre: '#B8894F',
          teak: '#7A5438',
          olive: '#5A614A',
          sand: '#C9B99F',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
