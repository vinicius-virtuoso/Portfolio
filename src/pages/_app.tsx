import type { AppProps } from 'next/app'

import { Container, GlobaStyles } from '@/styles/global'
import { Header } from '@/components/Header'

import { Sidebar } from '@/components/Sidebar'

import { ActiveContextProvider } from '@/context/ActiveContext'
import { ApolloProvider } from '@apollo/client'
import { client } from '@/services/client'

GlobaStyles()

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <Container initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <ActiveContextProvider>
          <Header />
          <Sidebar />

          <Component {...pageProps} />
        </ActiveContextProvider>
      </Container>
    </ApolloProvider>
  )
}
