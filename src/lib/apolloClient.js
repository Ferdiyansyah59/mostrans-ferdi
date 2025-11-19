import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

export function getClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: process.env.NEXT_PUBLIC_API_ROUTE,
      fetch,
    }),
    cache: new InMemoryCache(),
  });
}
