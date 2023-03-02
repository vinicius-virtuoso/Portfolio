import { useNavigationLinks } from '@/context/ActiveContext'
import Link from 'next/link'
import { Logo } from '../Logo'
import { LinkLi, ListMenu, SidebarContainer } from './styles'

export const Sidebar = () => {
  const { links, activeLink, handleNavigation } = useNavigationLinks()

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
    <SidebarContainer>
      <header>
        <Logo />
      </header>

      <ListMenu initial="hidden" animate="visible" variants={container}>
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.path}
            onClick={(event) => handleNavigation(event, link.path)}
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
    </SidebarContainer>
  )
}
