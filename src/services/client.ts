import { ApolloClient, InMemoryCache } from '@apollo/client'

export const client = new ApolloClient({
  uri: `${process.env.NEXT_PUBLIC_GRAPH_API_URL}`,
  ssrMode: true,

  cache: new InMemoryCache(),
})
