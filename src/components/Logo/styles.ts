import { styled } from '@/styles'

export const LogoContainer = styled('div', {
  width: '100%',
  maxWidth: '5.25rem',

  '@bpHMax': {
    maxWidth: '10.25rem',
  },

  img: {
    maxWidth: '100%',
    display: 'block',
    objectFit: 'contain',
  },
})
