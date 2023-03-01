import {
  createContext,
  MouseEvent,
  ReactNode,
  useContext,
  useState,
} from 'react'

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
}

const ActiveContextRoot = createContext<ActiveContextRootTypes>(
  {} as ActiveContextRootTypes
)

export const ActiveContextProvider = ({
  children,
}: ActiveContextProviderProps) => {
  const [activeLink, setActiveLink] = useState('')
  const links = [
    { path: 'hero', name: 'Inicio' },
    { path: 'projects', name: 'Projetos' },
    { path: 'skills', name: 'Habilidades' },
    { path: 'about', name: 'Sobre' },
    { path: 'contact', name: 'Contato' },
  ]

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault()

    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      })

      window.history.pushState({}, '', ``)
      setActiveLink(id)
    }
  }

  const handleScrollActiveLink = (section: string) => {
    setActiveLink(section)
  }

  return (
    <ActiveContextRoot.Provider
      value={{ activeLink, links, handleNavigation, handleScrollActiveLink }}
    >
      {children}
    </ActiveContextRoot.Provider>
  )
}

export const useNavigationLinks = () => useContext(ActiveContextRoot)
