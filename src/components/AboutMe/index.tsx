import Image from 'next/image'
import { SectionTitle } from '../SectionTitle'
import { AboutMeContainer, AboutMeDiv, AboutDescription } from './styled'
import { motion } from 'framer-motion'

interface AboutMeProps {
  personal: {
    title: string
    subtitle: string
    description: string

    personalImage: {
      url: string
    }
  }
}

export const AboutMe = ({ personal }: AboutMeProps) => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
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
    <AboutMeContainer>
      <SectionTitle text="Sobre" />
      <AboutMeDiv
        initial="hidden"
        whileInView="visible"
        variants={container}
        viewport={{ once: true }}
      >
        <motion.div variants={item}>
          <Image
            src={personal.personalImage.url}
            alt={personal.title}
            width={300}
            height={300}
          />
        </motion.div>

        <AboutDescription variants={item}>
          {personal.description}
        </AboutDescription>
      </AboutMeDiv>
    </AboutMeContainer>
  )
}
