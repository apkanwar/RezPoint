import '@/styles/globals.css'
import { DefaultSeo } from 'next-seo'
import { Public_Sans, Rubik } from 'next/font/google'
import NavbarPrimary from '@/components/navbar'
import SiteFooter from '@/components/footer'
import { NAV_ITEMS } from '@/docs/homeContent'

// Self-hosted at build time, so visitors' browsers never contact Google Fonts.
const rubik = Rubik({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-rubik', display: 'swap' })
const publicSans = Public_Sans({ subsets: ['latin'], variable: '--font-public-sans', display: 'swap' })

export default function App({ Component, pageProps }) {
  return (
    <>
      <DefaultSeo
        defaultTitle="RezPoint | Small Business Website Development"
        description="RezPoint builds small-business websites, apps and Claude connectors."
        openGraph={{
          type: 'website',
          locale: 'en_CA',
          siteName: 'RezPoint',
          images: [{ url: 'https://www.rezpoint.xyz/icon.png', width: 500, height: 500, alt: 'RezPoint' }],
        }}
        twitter={{ cardType: 'summary' }}
      />

      <div
        id="top"
        className={`${rubik.variable} ${publicSans.variable} flex min-h-screen flex-col bg-paper font-dText text-ink`}
      >
        <a
          href="#content"
          className="absolute left-3 top-[-48px] z-[300] rounded-m bg-action px-4 py-2.5 font-semibold text-white focus:top-3"
        >
          Skip to content
        </a>
        <NavbarPrimary navItems={NAV_ITEMS} />
        <main id="content" className="flex-1">
          <Component {...pageProps} />
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
