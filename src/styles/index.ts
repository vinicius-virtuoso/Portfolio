import { createStitches } from '@stitches/react'

export const {
  config,
  styled,
  globalCss,
  keyframes,
  getCssText,
  theme,
  css,
  createTheme,
} = createStitches({
  theme: {
    colors: {
      white: '#ffffff',
      gray900: '#121214',
      'gray900-opacity': 'rgba(18, 18, 20, 0.5)',
      'gray800-opacity': 'rgba(32, 32, 36, 0.5)',
      gray800: '#202024',
      gray600: '#707070',
      gray400: '#9696a0',
      gray300: '#c4c4cc',
      gray100: '#e1e1e6',

      'green600-opacity': 'rgba(0, 68, 48, 0.3)',
      green600: '#006345',
      'green500-opacity': 'rgba(35, 184, 50, 0.4)',
      green500: '#23B632',
      green300: '#00b37e',
      green200: '#15cf97',
    },

    fontSizes: {
      xss: '.775rem',
      xs: '.875rem',
      base: '1rem',
      md: '1.125rem',
      lg: '1.25rem',
      xl: '1.5rem',
      '2xl': '2rem',
      '3xl': '3rem',
      '4xl': '4rem',
      '5xl': '5rem',
      '6xl': '6rem',
      'title-medium': '2.5rem',
    },

    fonts: {
      Inter: "'Inter', sans-serif",
    },
  },
  media: {
    bp0: '(min-height: 550px)',
    bpHMax: '(min-height: 991px)',
    bp1: '(min-width: 670px)',
    bp2: '(min-width: 991px)',
    bp3: '(min-width: 1024px)',
    bp4: '(min-width: 1320px)',
  },
})
