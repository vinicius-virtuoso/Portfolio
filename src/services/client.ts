import { ApolloClient, InMemoryCache } from '@apollo/client'

export const client = new ApolloClient({
  uri: `${process.env.NEXT_GRAPH_API_URL}`,

  cache: new InMemoryCache(),
})
