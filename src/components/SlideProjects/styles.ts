import { styled } from '@/styles'
import { motion } from 'framer-motion'
import Link from 'next/link'

export const SlideContainer = styled(motion.div, {
  width: '100%',
  height: 'calc(100vh - 8.5rem)',
  a: { textDecoration: 'none', color: '$gray100' },
  '@bp3': {
    height: 'calc(100vh - 8.5rem)',
  },
  '@bpHMax': {
    height: 'calc(100vh - 12.5rem)',
    padding: '1rem',
  },
})

export const ProjectContainer = styled(motion.div, {
  width: '100%',

  height: '90%',
  minHeight: 300,

  display: 'flex',
  flexDirection: 'column',

  background: '$gray800',

  'div:nth-of-type(2)': {
    width: '100%',
    height: '100%',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',

    p: {
      fontSize: '$xl',
      color: '$gray100',

      '@bp0': {
        fontSize: '$2xl',
      },

      '@bp3': {
        fontSize: '$3xl',
      },
    },

    span: {
      width: '100%',
      height: '100%',
      display: 'block',
      fontSize: '$xs',
      color: '$gray300',
      lineHeight: 1.4,

      '&:nth-of-type(2)': {
        display: 'none',
      },

      '@bp0': {
        display: 'none',

        '&:nth-of-type(2)': {
          display: 'block',
          marginTop: '.5rem',
        },
      },
    },
  },

  img: {
    display: 'block',
    width: '100%',
    maxWidth: '100%',
    objectFit: 'cover',
    maxHeight: '100px',

    '@bp0': {
      maxHeight: '220px',
    },

    '@bp2': {
      maxHeight: '220px',
    },
    '@bp3': {
      maxHeight: '290px',
    },

    '@bpHMax': {
      maxHeight: '420px',
    },
  },
})

export const LinkProject = styled(Link, {
  width: '100%',
  height: '5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  border: '1px dashed $green600',

  fontSize: '$md',
  fontWeight: 'bold',
  letterSpacing: 1.2,

  '@bpHMax': {
    height: '6rem',
    fontSize: '$xl',
  },
  '&:hover': {
    background: '$gray900',
    borderStyle: 'solid',
  },
})
