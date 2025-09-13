/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(142, 90%, 50%)',
        secondary: 'hsl(231, 48%, 48%)',
        accent: 'hsl(39, 100%, 50%)',
        background: 'hsl(222, 26%, 31%)',
        surface: 'hsl(224, 23%, 36%)',
        success: 'hsl(160, 100%, 40%)',
        warning: 'hsl(45, 100%, 50%)',
        error: 'hsl(0, 100%, 50%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220,60%,10%,0.12)',
        'popover': '0 16px 48px hsla(220,60%,10%,0.16)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to bottom right, hsl(142, 90%, 50%), hsl(39, 100%, 50%))',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}