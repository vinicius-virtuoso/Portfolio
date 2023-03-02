import { motion } from 'framer-motion'
import { SectionTitleStyled } from './styles'

interface SectionTitleProps {
  text: string
}

export const SectionTitle = ({ text }: SectionTitleProps) => {
  const title = text.split('')

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <SectionTitleStyled
      initial="hidden"
      whileInView="visible"
      variants={container}
      viewport={{ once: false }}
    >
      {title.map((word, index) => (
        <motion.span key={index} variants={item}>
          {word === ' ' ? '\u00A0' : word}
        </motion.span>
      ))}
    </SectionTitleStyled>
  )
}
