import LoginNavbar from "@/components/navbars/loginNavbar";
import OnePageNavbar from "@/components/navbars/onePageNavbar";
import RoundedNavbar from "@/components/navbars/roundedNavbar";
import RoundedButton from "@/components/buttons/roundedButton";
import { NextSeo } from "next-seo";

export default function NavbarPage() {
  return (
    <div className="flex flex-col gap-10 my-10">
      <NextSeo
        title="RezPoint UI | Navbar Designs"
        description='Check out some of the navbar designs we can create for you. Custom ones can also be desinged and created to spec.'
        canonical='https://www.rezpoint.xyz/navbar'
        openGraph={{
          url: 'https://www.rezpoint.xyz/navbar',
          title:
            "RezPoint UI | Navbar Designs",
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
          siteName: 'RezPoint UI'
        }}
      />

      <LoginNavbar />
      <OnePageNavbar />
      <RoundedNavbar />

      <div className="fixed bottom-5 left-5">
        <RoundedButton page={"/"} value={"← Home"} />
      </div>
    </div>
  )
}