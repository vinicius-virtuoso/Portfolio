import type { AppProps } from 'next/app'

import { ContainerProject, GlobaStyles } from '@/styles/global'
import { Header } from '@/components/Header'
import { Inter } from '@next/font/google'

const inter = Inter({ subsets: ['latin'] })

GlobaStyles()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ContainerProject className={inter.className}>
      <Header />

      <Component {...pageProps} />
    </ContainerProject>
  )
}
