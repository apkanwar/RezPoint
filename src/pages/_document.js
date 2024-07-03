import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <link rel="Shortcut Icon" href="favicon.ico" />
      </Head>
      <body className="bg-artic-blue dark:bg-custom-black">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
