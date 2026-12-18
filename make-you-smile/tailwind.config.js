/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F2',
        blush: '#F8EAF0',
        petal: '#F3DCE5',
        lilac: '#EAE5F5',
        butter: '#FFF0C9',
        cocoa: '#51433D',
        taupe: '#8B7A75',
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', '"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Nunito Sans Variable"', '"Nunito Sans"', 'Inter', 'system-ui', 'sans-serif'],
        hand: ['"Caveat Variable"', 'Caveat', '"Bradley Hand"', 'cursive'],
      },
      boxShadow: {
        soft: '0 10px 30px -14px rgba(81,67,61,0.28)',
        lift: '0 28px 60px -28px rgba(81,67,61,0.38)',
      },
    },
  },
  plugins: [],
}
