import BigLogo from "@/components/bigLogo";
import DetailedButtonRow from "@/components/buttons/buttonedButtonRow";
import ButtonRow from "@/components/buttons/buttonRow";
import FAB from "@/components/fab";
import { NextSeo } from 'next-seo'

export default function Home() {
  const UIComponents = [{
    id: '1',
    name: 'Navbar',
    link: '/navbar',
    color: {
      background: '#0099FF',
      backgroundHover: '#00c1ffe6',
      border: 'transparent',
      text: 'white',
      textHover: 'white'
    }
  }, {
    id: '2',
    name: 'Footer',
    link: '/footer',
    color: {
      background: '#0099FF',
      backgroundHover: '#00c1ffe6',
      border: 'transparent',
      text: 'white',
      textHover: 'white'
    }
  }, {
    id: '3',
    name: 'Sliders',
    link: '/sliders',
    color: {
      background: '#0099FF',
      backgroundHover: '#00c1ffe6',
      border: 'transparent',
      text: 'white',
      textHover: 'white'
    }
  }, {
    id: '4',
    name: 'Inputs',
    link: '/inputs',
    color: {
      background: '#0099FF',
      backgroundHover: '#00c1ffe6',
      border: 'transparent',
      text: 'white',
      textHover: 'white'
    }
  }];

  const MainButtons = [{
    id: '1',
    name: 'Projects',
    link: '/projects',
    color: {
      background: 'transparent',
      backgroundHover: '#1B1C1E',
      border: '#1B1C1E',
      text: '#1B1C1E',
      textHover: 'white'
    }
  }];

  return (
    <>
      <NextSeo
        title="RezPoint UI | Toronto's Premier Solo UI and UX Developer"
        description='Offering to build you the website you need for your small business and offering our range of full stack developement and design services.'
        canonical='https://www.rezpoint.xyz/'
        openGraph={{
          url: 'https://www.rezpoint.xyz/',
          title:
            "RezPoint UI | Toronto's Premier Solo UI and UX Developer",
          description:
            'Offering to build you the website you need for your small business and offering our range of full stack developement and design services',
          images: [
            {
              url: '/rezpointLogo-light.png',
              width: 500,
              height: 500,
              alt: 'RezPoint Banner Light',
              type: 'image/png'
            }
          ],
          siteName: 'RezPoint UI'
        }}
      />

      <FAB />

      <div className="w-full min-h-screen bg-gradient-to-b from-white from-0% via-eazy-main-25 via-50% to-white to-100% dark:bg-none">
        <BigLogo />
        <div className="flex flex-col gap-12">
          <ButtonRow buttons={MainButtons} title='Take a Look at Some of Our Projects' />
          <DetailedButtonRow buttons={UIComponents} title='UI Components'
            description='Take a look at some of the UI components that I previously designed and used in my previous projects.' />
        </div>
      </div>
    </>
  )
}