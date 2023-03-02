import React from 'react'
import { HeroContainer, SocialLink, TextContainer } from './styles'

import { motion } from 'framer-motion'
import { EnvelopeSimple, GithubLogo, LinkedinLogo } from 'phosphor-react'
import { ButtonCV } from '../ButtonCV'

export const Hero = () => {
  const nameHero = 'Vinicius Virtuoso'.split('')
  const professionHero = 'Desenvolvedor Web Front-end'.split('')

  const socials = [
    {
      name: 'GitHub',
      href: 'https://github.com/vinicius-virtuoso',
      icon: <GithubLogo />,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vinicius-virtuoso',
      icon: <LinkedinLogo />,
    },
    {
      name: 'Email',
      href: 'mailto:viniciusvirtuoso1902@gmail.com',
      icon: <EnvelopeSimple />,
    },
  ]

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
    <>
      <HeroContainer>
        <div>
          <TextContainer>
            <motion.h1 initial="hidden" animate="visible" variants={container}>
              {nameHero.map((word, index) => (
                <motion.span key={index} variants={item}>
                  {word === ' ' ? '\u00A0' : word}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p initial="hidden" animate="visible" variants={container}>
              {professionHero.map((word, index) => (
                <motion.span key={index} variants={item2}>
                  {word === ' ' ? '\u00A0' : word}
                </motion.span>
              ))}
            </motion.p>
          </TextContainer>

          <motion.ul initial="hidden" animate="visible" variants={container}>
            {socials.map((social) => (
              <SocialLink href={social.href} key={social.name}>
                <motion.div variants={item}>
                  {social.icon}
                  <span>{social.name}</span>
                </motion.div>
              </SocialLink>
            ))}
          </motion.ul>
          <ButtonCV />
        </div>
      </HeroContainer>
    </>
  )
}
