/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts,scss}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF6EC',
          50: '#FEFCF7',
          100: '#FAF6EC',
          200: '#F3ECD8',
        },
        sage: {
          50: '#F5F9F2',
          100: '#E9F1E3',
          200: '#D4E4C9',
          300: '#B8D2A9',
          400: '#9ABD87',
          500: '#7BA568',
          600: '#5E8A4E',
          700: '#476B3B',
          800: '#3E5C3A',
          900: '#2C4228',
        },
        turmeric: {
          50: '#FEF9EC',
          100: '#FCF1D2',
          200: '#F8E0A4',
          300: '#F1D67C',
          400: '#ECCB6E',
          500: '#E8C468',
          600: '#D4A940',
          700: '#B28A2E',
          800: '#8F6E26',
          900: '#745920',
        },
        terracotta: {
          DEFAULT: '#C97B5C',
          light: '#E0A388',
          dark: '#A45E42',
        },
        water: {
          50: '#EEF5FA',
          100: '#DCEAF3',
          200: '#B8D4E3',
          300: '#94BED3',
          400: '#6FA8C3',
          500: '#4B92B3',
          600: '#3B7A9A',
          700: '#2C5F7A',
        },
        air: {
          50: '#F4F6FB',
          100: '#E5EAF4',
          200: '#D4DDF0',
          300: '#B6C4E4',
          400: '#97ABD7',
          500: '#7891C9',
          600: '#5B77BA',
        },
        ether: {
          50: '#FCF2EE',
          100: '#F9E4DD',
          200: '#F0B4A8',
          300: '#E89383',
          400: '#DF725C',
          500: '#D65340',
          600: '#B24130',
        },
        charcoal: {
          DEFAULT: '#1F2421',
          light: '#3A403C',
          soft: '#5A615C',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'Oswald', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(62, 92, 58, 0.06), 0 1px 2px rgba(62, 92, 58, 0.04)',
        card: '0 4px 16px rgba(62, 92, 58, 0.08), 0 2px 4px rgba(62, 92, 58, 0.04)',
        hover: '0 12px 32px rgba(62, 92, 58, 0.12), 0 4px 8px rgba(62, 92, 58, 0.06)',
        glow: '0 0 24px rgba(232, 196, 104, 0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spinReverse 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
      backgroundImage: {
        'leaf-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M50 10 Q30 30 50 50 Q70 30 50 10 Z' fill='%233E5C3A' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
