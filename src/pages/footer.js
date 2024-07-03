import Head from "next/head";
import RoundedButton from "@/components/buttons/roundedButton";
import SimpleFooter from "@/components/footers/simpleFooter";
import FooterWithIcons from "@/components/footers/footerIcons";
import DetailedFooter from "@/components/footers/detailedFooter";

export default function FooterPage() {
    return (
        <div className="flex flex-col gap-10 my-10">
            <Head>
                <title>Footers - RezPoint UI</title>
            </Head>

            <SimpleFooter />
            <FooterWithIcons />
            <DetailedFooter />

            <div className="fixed bottom-5 left-5">
                <RoundedButton page={"/"} value={"← Home"} />
            </div>
        </div>
    )
}