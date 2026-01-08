import RoundedButton from "@/components/buttons/roundedButton";
import Collage from "@/components/collage";
import { NextSeo } from "next-seo";

export default function ProjectsPage() {
    return (
        <div className="flex flex-col gap-10 my-10">
            <NextSeo
                title="RezPoint UI | Completed Projects"
                description='Check out some of the completed projects we can create for you. Custom ones can also be desinged and created to spec.'
                canonical='https://www.rezpoint.xyz/projects'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/projects',
                    title:
                        "RezPoint UI | Completed Projects",
                    description:
                        'Check out some of the completed projects we can create for you. Custom ones can also be desinged and created to spec.',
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

            <Collage />

            <div className="fixed bottom-5 left-5">
                <RoundedButton page={"/"} value={"← Home"} />
            </div>
        </div>
    )
}