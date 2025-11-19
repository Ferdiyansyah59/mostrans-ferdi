"use client";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

import { ApolloProvider } from "@apollo/client/react";

const client = new ApolloClient({
  link: new HttpLink({
    uri: process.env.NEXT_PUBLIC_API_ROUTE,
  }),
  cache: new InMemoryCache(),
});

function ApolloWrapper({ children }) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}

export default ApolloWrapper;
