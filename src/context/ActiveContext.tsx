import {
  createContext,
  MouseEvent,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'
import { useRouter } from 'next/router'

interface ActiveContextProviderProps {
  children: ReactNode
}

interface ActiveContextRootTypes {
  activeLink: string
  links: {
    path: string
    name: string
  }[]
  handleNavigation: (event: MouseEvent<HTMLAnchorElement>, id: string) => void
  handleScrollActiveLink: (section: string) => void
  openMenu: () => void
  closeMenu: () => void
  isOpen: boolean
}

const ActiveContextRoot = createContext<ActiveContextRootTypes>(
  {} as ActiveContextRootTypes
)

export const ActiveContextProvider = ({
  children,
}: ActiveContextProviderProps) => {
  const { pathname, push } = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')
  const links = [
    { path: 'hero', name: 'Inicio' },
    { path: 'about', name: 'Sobre' },
    { path: 'projects', name: 'Projetos' },
    { path: 'skills', name: 'Habilidades' },
  ]

  useEffect(() => {
    if (isOpen) {
      window.document.body.classList.add('no-scroll')
    } else {
      window.document.body.classList.remove('no-scroll')
    }
  }, [isOpen])

  useEffect(() => {
    console.log(pathname)
    if (pathname.startsWith('/projects')) {
      setActiveLink('projects')
    }
  }, [pathname])

  const openMenu = () => {
    setIsOpen(true)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault()

    const element = document.getElementById(id)

    if (pathname !== '/projects') {
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
        })

        window.history.pushState({}, '', id === 'hero' ? '/' : '')
      }
    } else {
      push('/').then(() => {
        setTimeout(() => {
          const element2 = document.getElementById(id)
          if (element2) {
            element2.scrollIntoView({
              behavior: 'smooth',
            })

            window.history.pushState({}, '', id === 'hero' ? '/' : '')
          }
        }, 500)
      })
    }
  }

  const handleScrollActiveLink = (section: string) => {
    setActiveLink(section)
  }

  return (
    <ActiveContextRoot.Provider
      value={{
        activeLink,
        links,
        handleNavigation,
        handleScrollActiveLink,
        isOpen,
        openMenu,
        closeMenu,
      }}
    >
      {children}
    </ActiveContextRoot.Provider>
  )
}

export const useNavigationLinks = () => useContext(ActiveContextRoot)
