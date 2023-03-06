import { styled } from '@/styles'
import { motion } from 'framer-motion'
import Link from 'next/link'

export const SlideContainer = styled(motion.div, {
  width: '100%',
  height: 'calc(100vh - 8.5rem)',
  a: { textDecoration: 'none', color: '$gray100' },
  '@bp3': {
    height: 'calc(100vh - 8.5rem)',

    '> div.keen-slider__slide': {
      minHeight: '680px !important',
      maxHeight: '680px',
    },
  },
  '@bpHMax': {
    height: 'calc(100vh - 12.5rem)',
    padding: '1rem',
  },
})

export const ProjectContainer = styled(motion.div, {
  width: '100%',

  height: '100%',
  minHeight: 480,

  display: 'flex',
  flexDirection: 'column',

  background: '$gray800',

  borderRadius: '4px',
  boxShadow: '0px 0px 10px 2px rgba(0,0,0,0.7)',
  overflow: 'hidden',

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
        fontSize: '$2xl',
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

          '@bp3': {
            fontSize: '$base',
          },
          '@bp4': {
            fontSize: '$md',
          },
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
      maxHeight: '320px',
    },
  },
})

export const LinkProject = styled(Link, {
  width: '100%',
  height: '5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,

  border: '1px dashed $green600',
  borderRadius: 4,

  fontSize: '$md',
  fontWeight: 'bold',
  letterSpacing: 1.2,

  '@bpHMax': {
    height: '6rem',
    fontSize: '$xl',
  },
  '&:hover': {
    transition: 'all 0.3s ease',
    background: '$gray900',
    borderStyle: 'solid',
  },
})

export const Flex = styled('div', {
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingRight: '1rem',
  paddingBottom: '.5rem',
})

export const LinkIn = styled(Link, {
  width: '100%',
  maxWidth: 150,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  textDecoration: 'none',
  textAlign: 'center',
  boxShadow: '0px 0px 2px 2px rgba(0,0,0,0.5)',
  background: '$gray900',

  fontWeight: 'bold',
  padding: '.7rem .5rem',
  border: '1px dashed $green600',
  borderRadius: 4,

  color: '$gray300',
  fontSize: '$base',

  '&:hover': {
    transition: 'all 0.3s ease',
    background: '$gray800',
    borderStyle: 'solid',
  },
})
