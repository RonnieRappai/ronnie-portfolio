/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Outfit"', '"Noto Sans Malayalam"', 'sans-serif'],
        display: ['"NektaDisplayFont"', '"Outfit"', '"Noto Sans Malayalam"', 'sans-serif'],
        editorial: ['"Outfit"', '"Noto Sans Malayalam"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        hand: ['"Just Me Again Down Here"', 'cursive'],
      },
      colors: {
        ink: '#111212',
        muted: '#767777',
        subtle: '#9A9DA6',
        canvas: '#FFFFFF',
        surface: '#F1F2F3',
        cyan: '#36C5F0',
        'cyan-soft': '#A4E5F8',
        magenta: '#E01E5A',
        'magenta-soft': '#FABED1',
        amber: '#ECB22E',
        'amber-soft': '#F5DDA1',
        mint: '#2FBC81',
        'mint-soft': '#A1DFC5',
        cocoa: '#331608',
      },
    },
  },
  plugins: [],
};
