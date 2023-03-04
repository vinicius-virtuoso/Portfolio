import { styled } from '@/styles'
import { motion } from 'framer-motion'

export const SearchContainer = styled(motion.div, {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '2px dashed $green600',
  background: '$gray900',
  boxShadow: '0px 1px 4px 2px rgba(0,0,0,0.25)',
  height: '100%',

  borderRadius: 4,

  label: {
    fontSize: '$lg',
    width: '20%',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',

    '@bp3': {
      fontSize: '$xl',
    },
  },

  '@bp3': {
    boxShadow: '0px 5px 10px 5px rgba(0,0,0,0.25)',
  },

  variants: {
    focus: {
      true: {
        transition: 'colors .4s ease-in',
        borderStyle: 'solid',
      },
      false: {
        borderStyle: 'dashed',
      },
    },
  },
})

export const SearchInput = styled('input', {
  width: '80%',
  height: '100%',
  fontSize: '$xss',
  paddingRight: '.5rem',
  border: 0,
  outline: 'none',
  background: '$gray900',
  color: '$gray300',

  transition: 'colors .4s ease-in',

  '@bpHMax': {
    width: '90%',

    paddingRight: '1rem',
    fontSize: '$lg',
  },

  '@bp3': {
    width: '90%',

    paddingRight: '1rem',
    fontSize: '$lg',
  },
})
