import '@/styles/globals.css'
import { useState, useEffect } from 'react';
import { DarkModeSwitch } from 'react-toggle-dark-mode';
import useColorMode from '@/hooks/useColorMode';
import { DefaultSeo } from 'next-seo'
// import TagManager from 'react-gtm-module';
import { v4 as uuid4 } from 'uuid'

export default function App({ Component, pageProps }) {
  const [isDarkMode, setDarkMode] = useState(false);
  const [colorMode, setColorMode] = useColorMode();

  const toggleDarkMode = (checked) => {
    setDarkMode(checked);
    setColorMode(colorMode === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    setDarkMode(colorMode === 'light' ? false : true);
  }, [isDarkMode]);

  useEffect(() => {
    // const tagManagerArgs = {
    //   gtmId: ''
    // }
    // TagManager.initialize(tagManagerArgs)

    const uuid = localStorage.getItem('uuid') ?? uuid4()
    localStorage.setItem('uuid', uuid)
  }, [])

  return (
    <main>
      <DefaultSeo
        openGraph={{
          type: 'website',
          locale: 'en',
          siteName: 'RezPoint UI'
        }}
      />

      <Component {...pageProps} />
      <div className="p-1 w-8 h-8 fixed bottom-3 right-3 rounded bg-gray-300 hover:bg-gray-400 dark:bg-eazy-main-100 dark:hover:bg-gray-400 transition ease-in duration-200">
        <DarkModeSwitch
          className='w-6 h-6'
          checked={isDarkMode}
          onChange={toggleDarkMode}
          size={120}
        />
      </div>
    </main>
  )
}