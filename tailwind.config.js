/** @type {import('tailwindcss').Config} */
// One hue on every page. The other colour names stay mapped to the same blue
// scale because ~600 utilities across the site still use them.
const blue = { 50: '#edf3ff', 100: '#dbe7ff', 200: '#bcd2ff', 300: '#8fb3ff', 400: '#5c8cfa', 500: '#2f69f1', 600: '#1b50dc', 700: '#1541b8', 800: '#0f3494', 900: '#0a2a74', 950: '#081c56' }
const ink = { 50: '#f5f8ff', 100: '#edf2fd', 200: '#d9e3f8', 300: '#bccbea', 400: '#8ea1cb', 500: '#55689a', 600: '#43568a', 700: '#2c3f74', 800: '#1a2c5f', 900: '#081c56', 950: '#06143f' }
const toBlue = ['blue', 'cyan', 'sky', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'primary', 'accent', 'success', 'warning']
const toInk = ['gray', 'slate', 'zinc', 'neutral', 'stone']

module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ...Object.fromEntries(toBlue.map((name) => [name, blue])),
        ...Object.fromEntries(toInk.map((name) => [name, ink])),
      },
      fontFamily: {
        sans: ['var(--font-anek)', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-anek)', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 3s ease infinite',
        'bounce': 'bounce 1s infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        bounce: {
          '0%, 100%': { 
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)'
          },
          '50%': { 
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)'
          }
        },
      },
      backgroundSize: {
        '200%': '200% 200%',
        '300%': '300% 300%',
      },
      gridRow: {
        'span-2': 'span 2 / span 2',
      },
      gridColumn: {
        'span-2': 'span 2 / span 2',
      },
      // ✅ Optional: Add container queries
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    // ✅ Optional: Add forms plugin
    // require('@tailwindcss/forms'),
  ],
}
