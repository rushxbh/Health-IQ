/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0d9488", // Teal 600
          light: "#14b8a6", // Teal 500
          dark: "#0f766e", // Teal 700
        },
        secondary: {
          DEFAULT: "#0ea5e9", // Sky 500
          light: "#38bdf8", // Sky 400
          dark: "#0284c7", // Sky 600
        },
        health: {
          50: "#f0fdfa", // Mint 50
          100: "#ccfbf1", // Mint 100
          900: "#134e4a", // Teal 900
        },
        slate: {
          850: "#1e293b", // Custom dark slate
          900: "#0f172a", // Standard slate 900
        }
      },
      animation: {
        'blob': 'blob 7s infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
