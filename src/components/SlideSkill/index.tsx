import { useRef, useState } from 'react'
import { CardSkill, WrapperSlide } from './styles'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

import { Autoplay } from 'swiper'
import Image from 'next/image'

interface SlideSkillProps {
  direction?: 'l' | 'r'
  skills: {
    id: string
    title: string
    slug: string
    description: string
    imageSkill: {
      url: string
    }
  }[]
  perViewQuant: number
}

export const SlideSkill = ({
  direction = 'r',
  skills,
  perViewQuant = 1,
}: SlideSkillProps) => {
  const verifyDirection = direction === 'l' ? true : false

  return (
    <WrapperSlide>
      <Swiper
        slidesPerView={perViewQuant}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          reverseDirection: verifyDirection,
          waitForTransition: true,
        }}
        modules={[Autoplay]}
      >
        {skills.map((skill) => (
          <CardSkill key={skill.id}>
            <Image
              src={skill.imageSkill.url}
              alt={skill.title}
              width={80}
              height={50}
            />
          </CardSkill>
        ))}
      </Swiper>
    </WrapperSlide>
  )
}
