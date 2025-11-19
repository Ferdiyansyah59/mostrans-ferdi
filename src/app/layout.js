import { Poppins } from "next/font/google";
import "./globals.css";
import ApolloWrapper from "@/components/ApolloWrapper";

const getPoppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Ferdi - Rick and Morty",
  description: "Ini adalah sebuah project untuk Rick and Morty",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://rickandmortyapi.com" />
        <link rel="dns-prefetch" href="https://rickandmortyapi.com" />
      </head>
      <body className={`${getPoppins.variable} antialiased`}>
        <ApolloWrapper>{children}</ApolloWrapper>
      </body>
    </html>
  );
}
