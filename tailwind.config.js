module.exports = {
  content: ["./*.html", "./blog/*.html"],
  theme: {
    extend: {
      colors: {
        navy:  { DEFAULT: '#0B1F3A', light: '#122847', dark: '#071528' },
        gold:  { DEFAULT: '#C9A84C', light: '#E2C574', dark: '#A88328' },
        cream: '#FAF7F2'
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans:    ['DM Sans', 'sans-serif'],
        head:    ['Bebas Neue', 'cursive']
      }
    }
  }
}
