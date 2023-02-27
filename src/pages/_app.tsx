import type { AppProps } from 'next/app'

import { Inter } from '@next/font/google'
import { GlobaStyles } from '@/styles/global'

const inter = Inter({ subsets: ['latin'] })

GlobaStyles()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={inter.className}>
      <Component {...pageProps} />
    </main>
  )
}
