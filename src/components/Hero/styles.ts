import { styled } from '@/styles'
import Link from 'next/link'

export const HeroContainer = styled('div', {
  width: '100%',
  height: '100vh',
  padding: '1rem',

  position: 'relative',

  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',

  '> div': {
    width: '100%',
    height: 270,

    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',

    '@bpHMax': {
      height: 480,
      gap: 20,
    },
    '@bp3': {
      height: '85%',
    },
  },

  '@bpHMax': {
    alignItems: 'center',
  },
  '@bp3': {
    maxWidth: 600,
    margin: '0 auto',
    height: '90vh',
  },

  ul: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '.5rem',

    '@bpHMax': {
      maxWidth: 500,
    },
  },
})

export const TextContainer = styled('div', {
  height: '100%',
  width: '100%',

  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',

  h1: {
    display: 'flex',
    fontSize: '$2xl',
    color: 'transparent',
    backgroundClip: 'text',
    backgroundImage:
      'linear-gradient(90deg, $green200 0%, $green300 20%, $green500 100%)',
    '-webkit-background-clip': 'text',
    '-webkit-text-fill-color': 'transparent',
    fontWeight: 800,

    '@bp0': {
      fontSize: '$title-medium',
    },
    '@bpHMax': {
      fontSize: '$5xl',
    },

    '@bp3': {
      fontSize: '$5xl',
    },
  },
  p: {
    display: 'flex',
    fontSize: '$xs',
    color: '$gray300',

    '@bpHMax': {
      fontSize: '$xl',
    },

    '@bp3': {
      fontSize: '$xl',
    },
  },
})

export const SocialLink = styled(Link, {
  position: 'relative',
  textDecoration: 'none',
  fontSize: '$2xl',
  color: '$gray300',

  '&:hover': {
    span: {
      opacity: 1,
    },
  },

  span: {
    transition: 'all .2s ease-in',
    position: 'absolute',
    top: '-20px',
    left: '50%',
    transform: 'translateX(-50%)',
    opacity: 0,

    fontSize: '$xs',
  },

  '@bpHMax': {
    fontSize: '$3xl',
    span: {
      top: '-30px',
      fontSize: '$lg',
    },
  },

  '@bp3': {
    fontSize: '$4xl',
    span: {
      top: '-20px',
      fontSize: '$lg',
    },
  },
})
