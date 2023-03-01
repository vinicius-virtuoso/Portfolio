import { globalCss, keyframes, styled } from '.'
import { motion } from 'framer-motion'

export const GlobaStyles = globalCss({
  '*': {
    margin: 0,
    padding: 0,
    boxSizing: 'border-box',
  },
  body: {
    '-webkit-font-smoothing': 'antialiased',
    fontFamily: '$Inter',
    backgroundColor: '$gray900',
    color: '$gray100',
    backgroundImage: `url(bg-project.svg)`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    height: '100%',

    scrollbarWidth: 'none',

    '&::-webkit-scrollbar': {
      display: 'none',
    },

    '&.no-scroll': {
      overflow: 'hidden',
    },
  },
  'body, input,textarea,button': {
    fontFamily: '$Inter',
    '-webkit-font-smoothing': 'antialiased',
  },
})

export const ContainerProject = styled(motion.main, {
  width: '100%',
  height: '100%',
  paddingTop: '3.5rem',

  '@bpHMax': {
    paddingTop: '5.5rem',
  },

  '@bp2': {
    paddingTop: 0,
    display: 'grid',
    gridTemplateColumns: 'minmax(100px,200px) 1fr',
    height: '100vh',
    gap: '1rem',
  },

  '@bp3': {
    display: 'grid',
    gridTemplateColumns: 'minmax(100px,240px) 1fr',
    height: '100vh',
    gap: '1.5rem',

    maxWidth: 1240,
    margin: '0 auto',
    paddingTop: '2rem',
    paddingBottom: '2rem',
  },
})

export const WarperSections = styled('div', {
  width: '100%',
  height: '100%',
  minHeight: 'calc(100vh - 3.5rem)',
  overflow: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '4rem',
  scrollSnapType: 'y mandatory',
  scrollbarWidth: 'none',
  scrollBehavior: 'smooth',

  '&::-webkit-scrollbar': {
    display: 'none',
  },

  '@bpHMax': {
    minHeight: 'calc(100vh - 5.5rem)',
    gap: '7rem',
  },
  '@bp3': {
    gap: '8rem',
  },

  section: {
    width: '100%',
    height: 'auto',
    minHeight: 'calc(100vh - 5.5rem)',
    position: 'relative',
    scrollSnapAlign: 'center',

    '@bp2': { padding: '1rem' },
    '@bp3': {
      padding: '1rem 0',
      display: 'grid',
      gridTemplateRows: '80px 1fr',
      minHeight: 'calc(100vh - 4rem)',
    },
  },
})

export const bounce = keyframes({
  '0%, 100%': {
    transform: 'translateY(-25%)',
    animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
  },
  '50%': {
    transform: 'translateY(0)',
    animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
  },
})
