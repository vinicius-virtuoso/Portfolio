import { motion } from 'framer-motion'

import { SectionTitle } from '../SectionTitle'
import { CardSkill, FlexContainer, SkillsContainer } from './styles'
import { useKeenSlider } from 'keen-slider/react'
import 'keen-slider/keen-slider.min.css'

import Image from 'next/image'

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
  const animation = { duration: 20000, easing: (t: number) => t }
  const animation2 = { duration: 50000, easing: (t: number) => t }

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    slides: {
      perView: 1,
      spacing: 10,
    },
    breakpoints: {
      '(min-width: 640px)': {
        slides: {
          origin: 'auto',
          perView: 1,
          spacing: 26,
        },
      },
      '(min-width: 800px)': {
        slides: {
          origin: 'auto',
          perView: 2,
          spacing: 28,
        },
      },
      '(min-width: 900px)': {
        slides: {
          origin: 'auto',
          perView: 8,
          spacing: 10,
        },
      },
    },
    loop: true,
    renderMode: 'performance',
    drag: false,
    created(s) {
      s.moveToIdx(5, false, animation)
    },
    updated(s) {
      s.moveToIdx(s.track.details.abs + 5, false, animation)
    },
    animationEnded(s) {
      s.moveToIdx(s.track.details.abs + 5, false, animation)
    },
  })

  const [sliderRef2] = useKeenSlider<HTMLDivElement>({
    slides: {
      perView: 1,
      spacing: 10,
    },
    breakpoints: {
      '(min-width: 640px)': {
        slides: {
          origin: 'auto',
          perView: 1,
          spacing: 26,
        },
      },
      '(min-width: 800px)': {
        slides: {
          origin: 'auto',
          perView: 2,
          spacing: 28,
        },
      },
      '(min-width: 900px)': {
        slides: {
          origin: 'auto',
          perView: 8,
          spacing: 10,
        },
      },
    },
    loop: true,
    renderMode: 'performance',
    drag: false,
    created(s) {
      s.moveToIdx(-5, false, animation2)
    },
    updated(s) {
      s.moveToIdx(s.track.details.abs - 5, false, animation2)
    },
    animationEnded(s) {
      s.moveToIdx(s.track.details.abs - 5, false, animation2)
    },
  })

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

  const arrDecorationSkills = [
    sliderRef,
    sliderRef2,
    sliderRef,
    sliderRef2,
    sliderRef,
  ]

  return (
    <SkillsContainer>
      <SectionTitle text="Habilidades" />

      <FlexContainer>
        <motion.ul
          initial="hidden"
          whileInView="visible"
          variants={container}
          viewport={{ once: false }}
        >
          {skills.map((skill) => (
            <motion.li key={skill.id} variants={item}>
              {skill.title}
            </motion.li>
          ))}
        </motion.ul>
        <div>
          {arrDecorationSkills.map((decorationSkill, index) => {
            return (
              <motion.div
                ref={decorationSkill}
                className="keen-slider"
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                {skills?.map((skill) => (
                  <CardSkill key={skill.id} className="keen-slider__slide">
                    <Image
                      src={skill.imageSkill.url}
                      alt={skill.title}
                      width={200}
                      height={200}
                    />
                  </CardSkill>
                ))}
              </motion.div>
            )
          })}
        </div>
      </FlexContainer>
    </SkillsContainer>
  )
}
