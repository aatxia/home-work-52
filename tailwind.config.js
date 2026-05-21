export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FDFBF7',
        'paper-alt': '#F4F4F0',
        ink: '#000000',
        shonen: '#FFE600',
        crimson: '#FF2A2A',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        comic: '4px 4px 0px 0px #000000',
        'comic-lg': '8px 8px 0px 0px #000000',
        'comic-xl': '12px 12px 0px 0px #000000',
      },
      animation: {
        'cart-wiggle': 'cart-wiggle 0.55s ease-in-out',
        'bounce-cart': 'bounce-cart 1.2s ease-in-out infinite',
        'ink-drip': 'ink-drip 3s ease-in-out infinite',
      },
      keyframes: {
        'cart-wiggle': {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(8deg) scale(1.15)' },
        },
        'bounce-cart': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'ink-drip': {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.02)' },
        },
      },
    },
  },
  plugins: [],
};
