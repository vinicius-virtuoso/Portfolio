import { globalCss, styled } from '.'
import { motion } from 'framer-motion'
import bgImg from '@/assets/bg-project.svg'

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

  '@bpHMax': {
    minHeight: 'calc(100vh - 5.5rem)',
  },

  section: {
    width: '100%',
    height: 'auto',
  },
})
