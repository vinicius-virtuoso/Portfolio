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

import { AnimatePresence } from 'framer-motion'
import { useNavigationLinks } from '@/context/ActiveContext'
import Link from 'next/link'

export const Header = () => {
  const { links, activeLink, handleNavigation, isOpen, closeMenu, openMenu } =
    useNavigationLinks()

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
  }

  return (
    <>
      <HeaderContainer>
        <Logo />
        <HamburgerContainer onClick={openMenu}>
          {!isOpen && <List />}
        </HamburgerContainer>
      </HeaderContainer>

      <Menu open={isOpen}>
        <header>
          <HamburgerContainer onClick={closeMenu}>
            {isOpen && <X />}
          </HamburgerContainer>
        </header>

        <AnimatePresence>
          {isOpen && (
            <ListMenu initial="hidden" animate="visible" variants={container}>
              {links.map((link, index) => (
                <Link
                  key={index}
                  href={link.path}
                  onClick={(event) => {
                    closeMenu()
                    handleNavigation(event, link.path)
                  }}
                  className={activeLink === link.path ? 'active' : ''}
                >
                  <LinkLi
                    variants={item}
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
                </Link>
              ))}
            </ListMenu>
          )}
        </AnimatePresence>
      </Menu>
    </>
  )
}
