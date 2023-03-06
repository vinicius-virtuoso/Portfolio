import { motion } from 'framer-motion'
import { ArrowLeft } from 'phosphor-react'
import { BackButton } from './styles'

interface BackLinkProps {
  href: string
}

export const BackLink = ({ href }: BackLinkProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
    >
      <BackButton href={href}>
        <ArrowLeft />
        Voltar
      </BackButton>
    </motion.div>
  )
}
