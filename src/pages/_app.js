import '@/styles/globals.css'
import { DefaultSeo } from 'next-seo'
import BackgroundLayers from '@/components/BackgroundLayers'
import NavbarPrimary from '@/components/navbar'
import { NAV_ITEMS } from '@/docs/homeContent'
import FAB from '@/components/rezpointUI/fab'

export default function App({ Component, pageProps }) {
  return (
    <>
      <DefaultSeo
        openGraph={{
          type: 'website',
          locale: 'en',
          siteName: 'RezPoint UI'
        }}
      />

      <div className="relative min-h-screen bg-[#f5f8ff] text-[#0d1526]">
        <BackgroundLayers />
        <NavbarPrimary navItems={NAV_ITEMS} />
        <div className="relative z-10">
          <Component {...pageProps} />
        </div>
        <FAB />
      </div>
    </>
  )
}
