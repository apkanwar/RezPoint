import '@/styles/globals.css'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { DefaultSeo } from 'next-seo'
import BackgroundLayers from '@/components/BackgroundLayers'
import NavbarPrimary from '@/components/navbar'
import { NAV_ITEMS } from '@/docs/homeContent'

export default function App({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return

    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  useEffect(() => {
    const shouldScrollToTop = !router.asPath.includes('#') || router.asPath.endsWith('#top')

    if (!shouldScrollToTop) return

    const scrollToTop = () => {
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }

    scrollToTop()
    const animationFrame = window.requestAnimationFrame(scrollToTop)
    const firstTimeout = window.setTimeout(scrollToTop, 0)
    const secondTimeout = window.setTimeout(scrollToTop, 100)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(firstTimeout)
      window.clearTimeout(secondTimeout)
    }
  }, [router.asPath])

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

      <div id="top" className="relative min-h-screen bg-[#f5f8ff] text-[#0d1526]">
        <BackgroundLayers />
        <NavbarPrimary navItems={NAV_ITEMS} />
        <div className="relative z-10">
          <Component {...pageProps} />
        </div>
      </div>
    </>
  )
}
