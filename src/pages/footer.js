import RoundedButton from "@/components/rezpointUI/buttons/roundedButton";
import SimpleFooter from "@/components/rezpointUI/footers/simpleFooter";
import FooterWithIcons from "@/components/rezpointUI/footers/footerIcons";
import DetailedFooter from "@/components/rezpointUI/footers/detailedFooter";
import { NextSeo } from "next-seo";

export default function FooterPage() {
    return (
        <div className="flex flex-col gap-10 py-40">
            <NextSeo
                title="RezPoint UI | Footer Designs"
                description='Check out some of the footer designs we can create for you. Custom ones can also be desinged and created to spec.'
                canonical='https://www.rezpoint.xyz/footer'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/footer',
                    title:
                        "RezPoint UI | Footer Designs",
                    description:
                        'Check out some of the footer designs we can create for you. Custom ones can also be desinged and created to spec.',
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

            <SimpleFooter />
            <FooterWithIcons />
            <DetailedFooter />
        </div>
    )
}
