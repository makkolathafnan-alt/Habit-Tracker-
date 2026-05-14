/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        neon: {
          green: '#00FFA3',
          pink: '#FF3366',
          blue: '#00B8FF'
        },
        glass: 'rgba(255, 255, 255, 0.05)',
        glassborder: 'rgba(255, 255, 255, 0.1)'
      },
      animation: {
        'neon-pulse': 'neonPulse 1.5s ease-out',
      },
      keyframes: {
        neonPulse: {
          '0%': { boxShadow: '0 0 0 0 rgba(0, 255, 163, 0.7)' },
          '70%': { boxShadow: '0 0 0 15px rgba(0, 255, 163, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(0, 255, 163, 0)' },
        }
      }
    },
  },
  plugins: [],
}
