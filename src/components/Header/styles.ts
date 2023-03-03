import { styled } from '@/styles'
import { motion } from 'framer-motion'

export const HeaderContainer = styled('header', {
  width: '100%',
  height: '3.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1rem',

  position: 'fixed',
  top: 0,
  zIndex: 97,

  background: '$gray900',
  boxShadow: '0px 1px 4px 2px rgba(0,0,0,0.25)',

  '@bp2': {
    display: 'none',
  },
  '@bpHMax': {
    height: '5.5rem',
  },
})

export const HamburgerContainer = styled('button', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2rem',
  height: '2rem',
  padding: 0,
  fontSize: '$2xl',

  color: '$gray100',
  background: 'transparent',
  border: 0,

  '@bpHMax': {
    width: '4rem',
    height: '4rem',
    fontSize: '$4xl',
  },
})

export const Menu = styled('nav', {
  position: 'fixed',
  background: '$gray900-opacity',
  top: 0,
  right: 0,
  height: '100%',
  zIndex: 99,
  backdropFilter: 'blur(15px)',

  boxShadow: '3px 0 10px 4px rgba(0, 0, 0, 0.5)',

  padding: '0 1rem',

  variants: {
    open: {
      true: {
        width: '90%',
        opacity: 1,
        transition: 'all .3s .0s ease-in-out',
      },
      false: {
        width: '0%',
        opacity: 0,
        padding: 0,
        transition: 'all .3s .5s ease-in-out',
      },
    },
  },

  '> header': {
    width: '100%',
    height: '3.5rem',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',

    '@bpHMax': {
      height: '5.5rem',
    },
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
    transition: 'colors 0.2s ease-out',
    fontWeight: 'bold',

    '&.active': {
      color: '$green500',
      opacity: 0.5,
      fontWeight: 'normal',
      fontSize: '$lg',
    },
  },
})

export const LinkLi = styled(motion.li, {
  width: '100%',
  padding: '.25rem',
  fontSize: '$xl',
  transition: 'colors .2s ease-out',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'left',

  span: {
    display: 'flex',
    width: '100%',
    maxWidth: '60%',

    '@bpHMax': {
      maxWidth: '50%',
    },
  },

  '@bp0': {
    fontSize: '$2xl',
    '&.active': {
      fontSize: '$xl',
    },
  },
  '@bp1': {
    fontSize: '$4xl',
    '&.active': {
      fontSize: '$3xl',
    },
  },
})
