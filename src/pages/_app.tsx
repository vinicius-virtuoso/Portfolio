import type { AppProps } from 'next/app'

import { ContainerProject, GlobaStyles } from '@/styles/global'
import { Header } from '@/components/Header'

import { Sidebar } from '@/components/Sidebar'
import { MouseEvent, useState } from 'react'
import { ActiveContextProvider } from '@/context/ActiveContext'

GlobaStyles()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ActiveContextProvider>
      <ContainerProject initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Header />
        <Sidebar />

        <Component {...pageProps} />
      </ContainerProject>
    </ActiveContextProvider>
  )
}
