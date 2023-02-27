import type { AppProps } from 'next/app'

import { ContainerProject, GlobaStyles } from '@/styles/global'
import { Header } from '@/components/Header'

import { Sidebar } from '@/components/Sidebar'

GlobaStyles()

export default function App({ Component, pageProps }: AppProps) {
  const links = [
    { path: '/', name: 'Inicio' },
    { path: '/projects', name: 'Projetos' },
    { path: '/skills', name: 'Habilidades' },
    { path: '/about', name: 'Sobre' },
    { path: '/contact', name: 'Contato' },
  ]

  return (
    <ContainerProject initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header links={links} />
      <Sidebar links={links} />

      <Component {...pageProps} />
    </ContainerProject>
  )
}
