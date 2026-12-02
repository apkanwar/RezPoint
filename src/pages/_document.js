import { Html, Head, Main, NextScript } from "next/document"

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/roundedIcon.png" />
        <link rel="apple-touch-icon" href="/roundedIcon.png" />
        <meta name="theme-color" content="#f5f8ff" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
