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
      gray800: '#202024',
      gray300: '#c4c4cc',
      gray100: '#e1e1e6',

      green600: '#006345',
      green500: '#00875f',
      green300: '#00b37e',
    },

    fontSizes: {
      md: '1.125rem',
      lg: '1.25rem',
      xl: '1.5rem',
      '2xl': '2rem',
      '3xl': '3rem',
      '4xl': '4rem',
      '5xl': '5rem',
      '6xl': '6rem',
    },
  },
  media: {
    bp1: '(max-width: 767px)',
    bp2: '(max-width: 991px)',
    bp3: '(max-width: 1024px)',
  },
})
