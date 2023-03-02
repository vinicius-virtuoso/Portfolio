import { motion } from 'framer-motion'

import { SectionTitle } from '../SectionTitle'
import { CardSkill, FlexContainer, SkillsContainer } from './styles'

import { useKeenSlider } from 'keen-slider/react'
import 'keen-slider/keen-slider.min.css'

import Image from 'next/image'
import { SlideSkill } from '../SlideSkill'

interface ListSkillsProps {
  skills: {
    id: string
    title: string
    slug: string
    description: string
    imageSkill: {
      url: string
    }
  }[]
}

export const ListSkills = ({ skills }: ListSkillsProps) => {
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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
    },
  }

  return (
    <SkillsContainer>
      <SectionTitle text="Habilidades" />

      <FlexContainer>
        <motion.ul
          initial="hidden"
          whileInView="visible"
          variants={container}
          viewport={{ once: true }}
        >
          {skills.map((skill) => (
            <motion.li key={skill.id} variants={item}>
              {skill.title}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="slide-mobile"
        >
          <SlideSkill skills={skills} perViewQuant={2} />
          <SlideSkill skills={skills} perViewQuant={2} direction="l" />
          <SlideSkill skills={skills} perViewQuant={2} />
          <SlideSkill skills={skills} perViewQuant={2} direction="l" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="slide-desktop"
        >
          <SlideSkill skills={skills} perViewQuant={8} />
          <SlideSkill skills={skills} perViewQuant={8} direction="l" />
          <SlideSkill skills={skills} perViewQuant={8} />
        </motion.div>
      </FlexContainer>
    </SkillsContainer>
  )
}
