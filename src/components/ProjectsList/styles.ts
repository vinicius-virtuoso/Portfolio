import { styled } from '@/styles'
import Link from 'next/link'
import { motion } from 'framer-motion'

export const ContainerList = styled('section', {
  width: '100%',
  height: 'calc(100vh - 3.5rem)',

  borderRadius: 4,

  display: 'grid',
  gridTemplateRows: 'minmax(40px, 45px) minmax(60px, 65px) 1fr',

  '> div': {
    padding: '.5rem',
    width: '100%',
    height: '100%',
  },

  '@bpHMax': {
    height: 'calc(100vh - 5.5rem)',
    gridTemplateRows: 'minmax(40px, 45px) minmax(60px, 90px)1fr',
    gap: '1rem',
    padding: '.5rem',
  },

  '@bp3': {
    gridTemplateRows: 'minmax(40px, 45px) minmax(60px, 85px) 1fr',
    gap: '1rem',
    padding: '.5rem',
  },
})

export const Content = styled(motion.div, {
  width: '100%',
  height: '100%',
  overflow: 'auto',
  padding: '.5rem',

  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: 8,
  alignContent: 'flex-start',

  '@bp3': {
    padding: '1rem 0',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
  },

  '@bpHMax': {
    gridTemplateColumns: '1fr 1fr',
  },
})

export const CardContainer = styled(motion.div, {
  maxHeight: 180,
  minHeight: 180,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  borderRadius: 4,
  border: '1px dashed $green600',
  boxShadow: '0px 5px 10px 5px rgba(0,0,0,0.25)',
  position: 'relative',

  '&:hover': {
    borderStyle: 'solid',
  },

  '@bp0': {
    maxHeight: 200,
    minHeight: 200,
  },
})

export const CardProject = styled(Link, {
  width: '100%',
  height: '100%',

  '@bp0': {
    img: {
      maxHeight: 200,
    },
  },

  img: {
    display: 'block',
    width: '100%',
    height: '100%',
    maxWidth: '100%',
    maxHeight: 180,
    objectFit: 'cover',
  },
})

export const CardDetails = styled('div', {
  top: 0,
  left: 0,
  position: 'absolute',
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'flex-end',
  padding: '.5rem 1rem',
  backgroundImage:
    'linear-gradient(0deg, rgba(0, 0, 0, 0.95) 22%, rgba(255, 255, 255, 0) 100%)',

  zIndex: 10,
  p: {
    color: '$gray300',
    fontWeight: 'bold',
    fontSize: '$lg',
  },

  '@bp3': {
    padding: '1rem 1.5rem',
  },
})

export const BackButton = styled(Link, {
  width: '100%',
  maxWidth: 'max-content',
  display: 'flex',
  alignItems: 'center',

  gap: 8,
  textDecoration: 'none',

  background: '$gray900',

  fontWeight: 'bold',
  padding: '.3rem 0',

  borderRadius: 4,

  color: '$gray300',
  fontSize: '$base',

  '&:hover': {
    transition: 'all 0.3s ease',
    background: '$gray800',
  },

  '@bpHMax': {
    fontSize: '$xl',
  },

  '@bp3': {
    fontSize: '$lg',
  },
})

export const EmptyCard = styled(motion.div, {
  width: '100%',
  height: '100%',
  textAlign: 'center',
  padding: '2rem .5rem',
  gridColumn: 'span 2',

  h4: {
    fontSize: '$lg',
    fontWeight: 'bold',
    color: '$gray300',
  },

  span: {
    fontSize: '$xss',
    opacity: 0.5,
  },

  '@bpHMax': {
    padding: '4rem .5rem',

    h4: {
      fontSize: '$2xl',
    },

    span: {
      fontSize: '$lg',
    },
  },

  '@bp3': {
    padding: '5rem 2rem',

    h4: {
      fontSize: '$3xl',
    },

    span: {
      fontSize: '$xl',
    },
  },
})
