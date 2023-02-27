import { styled } from '@/styles'

export const LogoContainer = styled('div', {
  width: '100%',
  maxWidth: '5.25rem',
  height: '100%',

  '@bpHMax': {
    maxWidth: '10.25rem',
  },

  '@bp2': {
    maxWidth: '8.25rem',
  },

  img: {
    maxWidth: '100%',
    height: '100%',
    display: 'block',
    objectFit: 'contain',
  },
})
