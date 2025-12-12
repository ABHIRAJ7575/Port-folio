/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        code: ['Fira Code', 'monospace'],
      },
      colors: {
        primary: {
            red: '#8B0000',
            darkRed: '#500000',
            blue: '#000080',
            darkBlue: '#000040',
        },
        accent: {
            orange: '#FF6B35',
            glow: '#FFA500',
        },
        dark: {
            bg: '#0A0E27',
            card: '#1A1A1A',
            lighter: '#2C2C2C',
        },
      },
      animation: {
        'float': 'float 20s infinite linear',
        'pulse-glow': 'pulse-glow 2s infinite',
        'border-rotate': 'border-rotate 4s linear infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '100%': { transform: 'translateY(-100vh) rotate(360deg)' },
        },
        'pulse-glow': {
            '0%, 100%': { boxShadow: '0 0 10px #FF6B35' },
            '50%': { boxShadow: '0 0 20px #FF8C42' },
        },
        'border-rotate': {
            '0%': { borderImageSource: 'linear-gradient(0deg, #006400, #00008B)' },
            '25%': { borderImageSource: 'linear-gradient(90deg, #008000, #000080)' },
            '50%': { borderImageSource: 'linear-gradient(180deg, #006400, #00008B)' },
            '75%': { borderImageSource: 'linear-gradient(270deg, #008000, #000080)' },
            '100%': { borderImageSource: 'linear-gradient(360deg, #006400, #00008B)' },
        }
      }
    },
  },
  plugins: [],
}
