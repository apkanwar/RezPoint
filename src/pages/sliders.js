import RoundedButton from "@/components/buttons/roundedButton";
import Carousel from "@/components/sliders/carousel";
import RatingsCarousel from "@/components/sliders/ratingsCarousel";
import ImageViewer from "@/components/sliders/imageViewer";
import InformationSteps from "@/components/sliders/infoSteps";
import ManualCarousel from "@/components/sliders/manualCarousel";
import { NextSeo } from "next-seo";

export default function SlidersPage() {
    const items = [{
        "id": 'x1-y1-z1',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }, {
        "id": 'x2-y2-z2',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }, {
        "id": 'x3-y3-z3',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }, {
        "id": 'x4-y4-z4',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }, {
        "id": 'x5-y5-z5',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }, {
        "id": 'x6-y6-z6',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }, {
        "id": 'x7-y7-z7',
        "allias": "/mini.png",
        "phase": "Pre-Construction",
        "name": "Welland Vale Project",
        "address": "St. Catharines, ON",
        "purchasePrice": 600000,
        "projectTerm": 5,
        "estimatedROI": 38.21,
        "type": "Lending"
    }]

    return (
        <div className="flex flex-col gap-10 my-10">
            <NextSeo
                title="RezPoint UI | Slider Designs"
                description='Check out some of the slider designs we can create for you. Custom ones can also be desinged and created to spec.'
                canonical='https://www.rezpoint.xyz/sliders'
                openGraph={{
                    url: 'https://www.rezpoint.xyz/sliders',
                    title:
                        "RezPoint UI | Slider Designs",
                    description:
                        'Check out some of the slider designs we can create for you. Custom ones can also be desinged and created to spec.',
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

            <Carousel api={'/api/reviews'} />
            <RatingsCarousel api={'/api/reviews'} />
            <div className="flex flex-col xl:flex-row xl:max-w-7xl mx-auto justify-between my-4">
                <ImageViewer />
                <InformationSteps />
            </div>
            <div className="flex flex-col py-4 px-8 gap-8 lg:p-36 lg:py-20 lg:gap-36">
                <ManualCarousel title="My Items" content={items} />
            </div>

            <div className="fixed bottom-5 left-5">
                <RoundedButton page={"/"} value={"← Home"} />
            </div>
        </div>
    )
}