import { styled } from '@/styles'
import Link from 'next/link'

export const BackButton = styled(Link, {
  width: '100%',
  maxWidth: 'max-content',
  display: 'flex',
  alignItems: 'center',

  gap: 8,
  textDecoration: 'none',

  background: '$gray900',

  fontWeight: 'bold',
  padding: '.5rem 1rem',

  borderRadius: 4,

  color: '$gray300',
  fontSize: '$base',

  '&:hover': {
    transition: 'all 0.3s ease',
    background: '$gray800',
  },

  '@bpHMax': {
    fontSize: '$xl',
    padding: '1rem',
  },

  '@bp3': {
    fontSize: '$xl',
    padding: '.5rem',
  },
})
