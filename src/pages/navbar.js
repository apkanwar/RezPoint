import LoginNavbar from "@/components/rezpointUI/navbars/loginNavbar";
import OnePageNavbar from "@/components/rezpointUI/navbars/onePageNavbar";
import RoundedNavbar from "@/components/rezpointUI/navbars/roundedNavbar";
import { NextSeo } from "next-seo";

export default function NavbarPage() {
  return (
    <div className="flex flex-col gap-10 py-40">
      <NextSeo
        title="RezPoint | Navbar Designs"
        description='Check out some of the navbar designs we can create for you. Custom ones can also be desinged and created to spec.'
        canonical='https://www.rezpoint.xyz/navbar'
        noindex
        nofollow
        openGraph={{
          url: 'https://www.rezpoint.xyz/navbar',
          title:
            "RezPoint | Navbar Designs",
          description:
            'Check out some of the navbar designs we can create for you. Custom ones can also be desinged and created to spec.',
          images: [
            {
              url: '/rezpointLogo-light.png',
              width: 500,
              height: 500,
              alt: 'RezPoint Banner Light',
              type: 'image/png'
            }
          ],
          siteName: 'RezPoint'
        }}
      />

      <LoginNavbar />
      <OnePageNavbar />
      <RoundedNavbar />
    </div>
  )
}
