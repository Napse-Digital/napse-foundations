/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,ts,jsx,tsx,vue,svelte}'],
  theme: {
    extend: {
      colors: {
        napse: {
          'deep-forest': '#081715',
          'dark-emerald': '#1E443A',
          forest: '#305B4F',
          'muted-green': '#556A65',
          sage: '#6D9E8F',
          mint: '#9BC7B8',
          'pale-mint': '#B2D6C9',
          accent: '#348C6F',
          canvas: '#F0F4F2',
          ink: '#10201C',
          body: '#53615C',
          muted: '#7C8984',
          line: '#DCE7E2'
        }
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      },
      borderRadius: {
        napse: '18px',
        'napse-xl': '24px'
      },
      boxShadow: {
        napse: '0 12px 36px rgba(16, 48, 39, .07)',
        'napse-float': '0 20px 60px rgba(7, 31, 24, .16)'
      },
      backgroundImage: {
        'napse-hero': 'radial-gradient(ellipse at 76% 74%, rgba(155,199,184,.54), transparent 36%), radial-gradient(ellipse at 24% 105%, rgba(52,140,111,.50), transparent 42%), linear-gradient(120deg, #050D0B 0%, #081715 52%, #102B23 100%)',
        'napse-mint': 'linear-gradient(135deg, #B2D6C9 0%, #78B9A2 52%, #348C6F 100%)'
      }
    }
  },
  plugins: []
};
