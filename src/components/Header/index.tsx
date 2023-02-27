import {
  HamburgerContainer,
  HeaderContainer,
  LinkLi,
  ListMenu,
  Menu,
} from './styles'
import React, { useState } from 'react'
import { Logo } from '../Logo'
import { List, X } from 'phosphor-react'

import { AnimatePresence, motion } from 'framer-motion'

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { path: '/', name: 'Inicio' },
    { path: '/projects', name: 'Projetos' },
    { path: '/skills', name: 'Habilidades' },
    { path: '/about', name: 'Sobre' },
    { path: '/contact', name: 'Contato' },
  ]

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
    },
    exit: {},
  }

  return (
    <>
      <HeaderContainer>
        <Logo />
        <HamburgerContainer onClick={() => setIsOpen(!isOpen)}>
          {!isOpen && <List />}
        </HamburgerContainer>
      </HeaderContainer>

      <Menu open={isOpen}>
        <header>
          <HamburgerContainer onClick={() => setIsOpen(!isOpen)}>
            {isOpen && <X />}
          </HamburgerContainer>
        </header>

        <AnimatePresence>
          {isOpen && (
            <ListMenu initial="hidden" animate="visible" variants={container}>
              {links.map((link, index) => (
                <LinkLi
                  key={index}
                  variants={item}
                  className={links[0].name == link.name ? 'active' : ''}
                  exit={{
                    x: 50,
                    opacity: 0,
                    transition: {
                      delay: (1 * index) / 10,
                    },
                  }}
                >
                  {link.name}
                </LinkLi>
              ))}
            </ListMenu>
          )}
        </AnimatePresence>
      </Menu>
    </>
  )
}
