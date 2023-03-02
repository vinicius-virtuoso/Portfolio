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
    backgroundImage: `url(bg-mobile.min.svg)`,
    '@bp3': {
      backgroundImage: `url(bg-desktop.min.svg)`,
    },

    backgroundSize: 'contain',
    backgroundAttachment: 'fixed',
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

export const Container = styled(motion.main, {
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
  gap: '6.5rem',

  scrollBehavior: 'smooth',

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

  '@bpHMax': {
    minHeight: 'calc(100vh - 5.5rem)',
    gap: '7rem',
  },
  '@bp3': {
    gap: '8rem',
    padding: '1rem',
  },

  section: {
    width: '100%',
    height: '100vh',
    position: 'relative',

    '&:not(&:nth-of-type(1))': {
      paddingTop: '3.5rem',
      background: '$gray900',

      '@bp3': {
        paddingTop: 0,
      },
      '@bpHMax': {
        paddingTop: '5.5rem',
      },
    },

    '@bp2': { padding: '1rem' },
    '@bp3': {
      padding: '0 0',
      display: 'grid',
      gridTemplateRows: '80px 1fr',
      paddingTop: '0rem',
      minHeight: 'calc(100vh - 4rem)',
    },
  },
})
