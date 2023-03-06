import { styled } from '@/styles'
import Link from 'next/link'

export const ContainerProject = styled('div', {
  width: '100%',
  height: 'calc(100vh - 3.5rem)',
  display: 'grid',
  gridTemplateRows: 'minmax(40px, 40px) 1fr',
  padding: '.5rem 1rem',
  overflow: 'auto',

  '@bpHMax': {
    padding: '1rem 2rem',
    gridTemplateRows: 'minmax(40px, 65px) 1fr',
    height: 'calc(100vh - 5.5rem)',
  },
  '@bp3': {
    padding: '1rem 1rem',
    gridTemplateRows: 'minmax(65px, 65px) 1fr',
  },
})

export const Content = styled('div', {
  width: '100%',
  height: '100%',
  overflow: 'auto',
  background: '$gray900',
  paddingBottom: '2rem',

  '&::-webkit-scrollbar': {
    width: 3,
    background: '$gray800-opacity',
    borderRadius: 4,
  },
  '&::-webkit-scrollbar-track': {
    boxShadow: 'inset 0 0 6px rgba(0, 0, 0, 0.3)',
  },

  '&::-webkit-scrollbar-thumb': {
    backgroundImage:
      'linear-gradient(0deg, $gray800, $green500-opacity, $gray800)',
  },
})

export const DetailsContainer = styled('div', {
  width: '100%',
  height: 'auto',
  minHeight: '55vh',
  display: 'grid',
  gridTemplateRows: 'minmax(100px, 140px) 1fr',
  gap: 12,

  overflow: 'auto',

  img: {
    display: 'flex',
    height: 140,
    width: '100%',
    objectFit: 'cover',

    overflow: 'hidden',
    borderRadius: 4,
  },

  '@bpHMax': {
    gridTemplateRows: 'minmax(200px, 320px) 1fr',

    img: {
      height: 320,
    },
  },

  '@bp3': {
    gridTemplateRows: 'minmax(200px, 350px) 1fr',

    img: {
      height: 350,
    },
  },
})

export const ContentDetails = styled('div', {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,

  '> div': {
    paddingBottom: '.5rem',
  },

  h2: {
    fontWeight: 'bold',
    fontSize: '$lg',
    marginBottom: '.5rem',
  },
  p: {
    fontSize: '$xs',
    lineHeight: 1.4,
    color: '$gray400',
  },

  h3: {
    fontSize: '$base',
    color: '$gray300',
    padding: '1rem 0',
  },

  ul: {
    padding: '0 1rem',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    flexDirection: 'column',
    fontSize: '$xs',
    color: '$gray400',
  },

  '@bpHMax': {
    h2: {
      fontSize: '$3xl',
    },
    p: {
      fontSize: '$lg',
    },

    h3: {
      fontSize: '$xl',
    },

    ul: {
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 12,
      fontSize: '$lg',
    },
  },
  '@bp3': {
    // background: '$gray900',
    h2: {
      fontSize: '$2xl',
    },
    p: {
      fontSize: '$md',
    },

    h3: {
      fontSize: '$lg',
    },

    ul: {
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 12,
      fontSize: '$md',
    },
  },
})

export const ButtonsGroup = styled('div', {
  width: '100%',
  height: '4rem',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
})

export const LinkButton = styled(Link, {
  fontSize: '$xs',
  textDecoration: 'none',
  color: '$gray300',
  background: '$gray900',
  cursor: 'pointer',
  boxShadow: '0px 0px 5px 1px rgba(0,0,0,0.5)',
  padding: '.7rem 1rem',
  borderRadius: 4,
  border: '1px dashed $green600',
  minWidth: 120,
  textAlign: 'center',
  fontWeight: 'bold',

  '@bpHMax': {
    minWidth: 200,
    padding: '1rem',

    fontSize: '$lg',
  },

  '&:hover': {
    border: '1px solid $green600',
    background: '$gray800',
  },

  variants: {
    secondary: {
      true: {
        background: '$green600',
        border: '1px dashed $gray900',

        '&:hover': {
          border: '1px solid $gray600',
          background: '$gray800',
        },
      },
    },
  },
})

export const ButtonDisabled = styled('button', {
  fontSize: '$xs',
  color: '$gray300',
  background: '$gray900',
  padding: '.7rem 1rem',
  minWidth: 120,
  textAlign: 'center',
  fontWeight: 'bold',
  opacity: 0.5,
  border: 0,

  '@bpHMax': {
    minWidth: 200,
    padding: '1rem',

    fontSize: '$lg',
  },
})
