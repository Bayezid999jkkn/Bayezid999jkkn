module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          50: '#f7f5ff',
          100: '#efe9ff',
          500: '#7c3aed',
          700: '#5b21b6'
        }
      },
      boxShadow: {
        'premium-soft': '0 10px 30px rgba(124,58,237,0.18)'
      }
    }
  },
  plugins: []
}
