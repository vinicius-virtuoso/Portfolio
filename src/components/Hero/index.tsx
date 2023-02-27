import React from 'react'
import { HeroContainer } from './styles'

import { motion } from 'framer-motion'

export const Hero = () => {
  const nameHero = 'Vinicius Virtuoso'.split('')
  const professionHero = 'Desenvolvedor Web Front-end'.split('')

  const container = {
    hidden: { opacity: 1 },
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
  const item2 = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <HeroContainer>
      <div>
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={container}
          className="w-full text-4xl sm:text-6xl md:text-7xl xl:text-8xl 2xl:text-9xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-br from-green-800 via-primary to-green-100 flex md:justify-center"
        >
          {nameHero.map((word, index) => (
            <motion.span key={index} variants={item}>
              {word === ' ' ? '\u00A0' : word}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={container}
          className="w-full text-right text-lg md:text-3xl text-gray-300 flex justify-center"
        >
          {professionHero.map((word, index) => (
            <motion.span key={index} variants={item2}>
              {word === ' ' ? '\u00A0' : word}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </HeroContainer>
  )
}
