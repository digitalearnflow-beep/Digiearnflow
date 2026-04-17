/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Space Grotesk"', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
        mono:    ['"Space Grotesk"', 'monospace'],
        // backward compat
        syne: ['"Bricolage Grotesque"', '"Space Grotesk"', 'sans-serif'],
        dm:   ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        gold:   { DEFAULT: '#C9A84C', light: '#F0D080', dark: '#8B6A1A' },
        ink:    { DEFAULT: '#060611', 2: '#0D0D1F' },
        purple: { deep: '#5B21B6' },
      },
      animation: {
        'float':    'floatUpDown 4s ease-in-out infinite',
        'shimmer':  'shimmer 3s ease-in-out infinite',
        'gradient': 'gradientShift 3s linear infinite',
      },
      backgroundImage: {
        'hero-dark': 'linear-gradient(160deg, #060611 0%, #0D0D1F 50%, #12072A 100%)',
        'gold-grad': 'linear-gradient(135deg, #C9A84C 0%, #F0D080 50%, #C9A84C 100%)',
      },
    },
  },
  plugins: [],
}
