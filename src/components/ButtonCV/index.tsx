import { saveAs } from 'file-saver'
import { motion } from 'framer-motion'
import { ButtonContainer } from './styles'

export const ButtonCV = () => {
  const saveFile = () => {
    saveAs(
      '/cv/Curriculo Vinicius Eduardo Virtuoso.pdf',
      'Curriculo Vinicius Virtuoso.pdf'
    )
  }

  return (
    <ButtonContainer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      onClick={saveFile}
    >
      Baixar CV
    </ButtonContainer>
  )
}
