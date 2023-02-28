import { styled } from '@/styles'
import { motion } from 'framer-motion'

export const SectionTitleStyled = styled(motion.h2, {
  display: 'flex',
  fontSize: '$2xl',
  padding: '2rem 1rem',

  '@bp3': {
    fontSize: '$3xl',
  },
})
