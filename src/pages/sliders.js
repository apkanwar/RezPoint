import Head from "next/head";
import RoundedButton from "@/components/buttons/roundedButton";
import Carousel from "@/components/sliders/carousel";
import RatingsCarousel from "@/components/sliders/ratingsCarousel";
import ImageViewer from "@/components/sliders/imageViewer";
import InformationSteps from "@/components/sliders/infoSteps";

export default function SlidersPage() {
    return (
        <div className="flex flex-col gap-10 my-10">
            <Head>
                <title>Footers - RezPoint UI</title>
            </Head>

            <Carousel api={'/api/reviews'} />
            <RatingsCarousel api={'/api/reviews'} />
            <div className="flex flex-col xl:flex-row xl:max-w-7xl mx-auto justify-between my-4">
                <ImageViewer api={'/api/imageData'} />
                <InformationSteps api={'/api/cardData'} />
            </div>

            <div className="fixed bottom-5 left-5">
                <RoundedButton page={"/"} value={"← Home"} />
            </div>
        </div>
    )
}