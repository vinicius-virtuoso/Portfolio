import { styled } from '@/styles'
import { motion } from 'framer-motion'
import Link from 'next/link'

export const SlideContainer = styled(motion.div, {
  width: '100%',
  height: 'calc(100vh - 8.5rem)',
  a: { textDecoration: 'none', color: '$gray100' },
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

      '@bpHMax': {
        fontSize: '$4xl',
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

      '@bp1': {
        display: 'none',
      },

      '&:nth-of-type(2)': {
        display: 'none',
      },
      '&:nth-of-type(3)': {
        display: 'none',
      },

      '&:nth-of-type(4)': {
        display: 'none',
        '@bp1': {
          display: 'block',
          fontSize: '$base',
        },
        '@bpHMax': {
          display: 'none',
        },
        '@bp3': {
          display: 'none',
        },
      },
      '&:nth-of-type(5)': {
        display: 'none',

        '@bpHMax': {
          display: 'block',
          fontSize: '$xl',
        },

        '@bp3': {
          display: 'block',
          fontSize: '$lg',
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
