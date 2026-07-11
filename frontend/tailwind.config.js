/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aws: {
          navy: '#232F3E',
          'navy-light': '#2A3F54',
          orange: '#FF9900',
          'orange-hover': '#EC7211',
          'orange-light': '#FFF3E0',
          blue: '#0972D3',
          'blue-hover': '#0561B8',
          'blue-light': '#F0F7FF',
          bg: '#F2F3F3',
          card: '#FFFFFF',
          border: '#D5DBDB',
          'border-dark': '#AAB7B8',
          text: '#16191F',
          'text-secondary': '#545B64',
          'text-label': '#687078',
          green: '#1D8102',
          'green-bg': '#F2F8F0',
          red: '#D13212',
          'red-bg': '#FDF3F1',
          yellow: '#FF9900',
          'yellow-bg': '#FEF8F0',
          'gray-bg': '#FAFAFA',
          'row-hover': '#F5F8FA',
          'row-selected': '#E9F3FE',
        },
      },
      fontFamily: {
        aws: ['"Open Sans"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'aws-xs': ['11px', '16px'],
        'aws-sm': ['12px', '16px'],
        'aws-base': ['14px', '22px'],
        'aws-lg': ['16px', '24px'],
        'aws-xl': ['18px', '24px'],
        'aws-2xl': ['20px', '28px'],
        'aws-3xl': ['24px', '30px'],
      },
    },
  },
  plugins: [],
};
