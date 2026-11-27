/** @type {import('tailwindcss').Config} */

/*
 * Napse Design Kit v1 — token reference for the separate landing implementation.
 * Keep brand primitives aligned with design/design-tokens.json.
 * This file is a reference artifact, not the landing-page source.
 */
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
          surface: '#FFFFFF',
          ink: '#10201C',
          body: '#53615C',
          muted: '#7C8984',
          line: '#DCE7E2',

          /* Semantic aliases; each maps to a Design Kit v1 primitive. */
          'page-background': '#081715',
          'primary-on-dark': '#B2D6C9',
          'primary-on-dark-text': '#10201C',
          'primary-on-light': '#081715',
          'primary-on-light-text': '#FFFFFF'
        }
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      },
      fontSize: {
        'napse-h1': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.02' }],
        'napse-h2': ['clamp(1.875rem, 3.5vw, 3.25rem)', { lineHeight: '1.08' }]
      },
      borderRadius: {
        'napse-sm': '8px',
        napse: '12px',
        'napse-lg': '18px',
        'napse-xl': '24px'
      },
      boxShadow: {
        napse: '0 12px 36px rgba(16, 48, 39, .07)',
        'napse-float': '0 20px 60px rgba(7, 31, 24, .16)'
      },
      backgroundImage: {
        'napse-page-field': 'radial-gradient(ellipse at 76% 24%, rgba(109,158,143,.22), transparent 34%), radial-gradient(ellipse at 18% 64%, rgba(48,91,79,.34), transparent 42%), linear-gradient(180deg, #081715 0%, #1E443A 56%, #081715 100%)',
        'napse-dark-panel': 'radial-gradient(ellipse at 50% 120%, rgba(109,158,143,.18), transparent 52%), linear-gradient(135deg, #081715 0%, #1E443A 100%)'
      },
      transitionDuration: {
        'napse-fast': '140ms',
        'napse-normal': '220ms',
        'napse-slow': '420ms'
      }
    }
  },
  plugins: []
};
