import { styled } from '@/styles'
import { motion } from 'framer-motion'

export const AboutMeContainer = styled('div', {
  width: '100%',
  minHeight: '90vh',

  '@bp3': {
    display: 'grid',
    gridTemplateRows: '100px 1fr',
    alignItems: 'center',
  },
})

export const AboutMeDiv = styled(motion.div, {
  width: '100%',
  height: '100%',
  padding: '1rem',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: '1rem',

  '@bp3': {
    flexDirection: 'row-reverse',
    height: 'auto',
    padding: '0',
  },

  '> div': {
    width: '100%',

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    '@bp3': {
      width: '70%',
      height: '100%',
    },

    img: {
      display: 'block',
      width: 100,
      height: 100,
      boxSizing: 'border-box',
      objectFit: 'contain',
      opacity: 0.7,
      borderRadius: 8,

      '@bp0': {
        fontSize: '$md',
        height: 140,
        width: 140,
      },
      '@bpHMax': {
        height: 240,
        width: 240,
      },
      '@bp3': {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
      },
    },
  },
})

export const AboutDescription = styled(motion.p, {
  width: '100%',
  height: '100%',
  fontSize: '$xs',
  color: '$gray300',

  lineHeight: 1.4,

  '@bp0': {
    fontSize: '$md',
  },
  '@bp3': {
    fontSize: '$lg',
    lineHeight: 1.4,
  },
  '@bpHMax': {
    fontSize: '$xl',
  },
})
