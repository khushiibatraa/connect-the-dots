/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#160F20',
        navy: '#182638',
        cosmic: '#0C101B',
        pink: {
          soft: '#EA9AB8',
        },
        lavender: {
          electric: '#A99ACB',
        },
        starlight: '#F7F0EC',
        gold: {
          antique: '#C5A46D',
        },
        muted: {
          blue: '#52718A',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'pink-glow': '0 0 28px rgba(234, 154, 184, 0.32)',
        'lavender-glow': '0 0 28px rgba(169, 154, 203, 0.28)',
        'gold-glow': '0 0 24px rgba(197, 164, 109, 0.28)',
      },
    },
  },
  plugins: [],
};
