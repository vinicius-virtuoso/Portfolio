import { styled } from '@/styles'
import { motion } from 'framer-motion'

export const ButtonContainer = styled(motion.div, {
  width: '100%',
  padding: '1rem 2rem',
  border: '1px dashed $green600',
  borderRadius: 4,

  textAlign: 'center',
  boxShadow: '0px 0px 2px 2px rgba(0,0,0,0.5)',
  background: '$gray900',

  fontWeight: 'bold',
  transition: 'colors 0.2s ease-in',

  cursor: 'pointer',

  '&:hover': {
    background: '$gray800',
    borderStyle: 'solid',
  },

  '@bpHMax': {
    maxWidth: 500,
    padding: '1rem 2rem',
    fontSize: '$2xl',
    marginTop: '1rem',
  },

  '@bp3': {
    fontSize: '$2xl',
    maxWidth: 300,
    margin: '0 auto',
  },
})
