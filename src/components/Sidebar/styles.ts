import { styled } from '@/styles'
import { motion } from 'framer-motion'

export const SidebarContainer = styled('nav', {
  display: 'none',
  width: '100%',
  height: '100%',

  alignItems: 'start',

  border: '1px dashed $green600',
  borderRadius: 4,
  boxShadow: '-1px 0 1px 3px rgba(0,0,0,0.3)',
  background: '$gray900',

  header: {
    width: '100%',
    height: '100%',
    background: '$gray800-opacity',
    padding: '2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  '@bp2': {
    display: 'grid',
    gridTemplateRows: '140px 1fr',
  },
  '@bp3': {
    display: 'grid',
    gridTemplateRows: '170px 1fr',
    borderRight: '1px dashed $green600',
    borderLeft: 'none',
  },
  '@bp4': {
    display: 'grid',
    gridTemplateRows: '170px 1fr',
    border: '1px dashed $green600',
  },
})

export const ListMenu = styled(motion.ul, {
  width: '100%',
  height: '100%',
  padding: '5rem 2rem',
  listStyle: 'none',

  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'start',
  flexDirection: 'column',
  gap: '.25rem',

  '> a': {
    textDecoration: 'none',
    color: '$gray300',
    transition: 'all 0.2s ease-out',
    fontWeight: 'bold',

    '&.active': {
      fontWeight: 'normal',
      fontSize: '$lg',
      color: '$green500',
      opacity: 0.5,
    },
  },
})

export const LinkLi = styled(motion.li, {
  width: '100%',
  padding: '.25rem',
  fontSize: '$xl',
  transition: 'colors .2s ease-out',
})
