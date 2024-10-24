import Head from "next/head";
import RoundedButton from "@/components/buttons/roundedButton";
import Collage from "@/components/collage";

export default function ProjectsPage() {
    return (
        <div className="flex flex-col gap-10 my-10">
            <Head>
                <title>Projects - RezPoint UI</title>
            </Head>

            <Collage />

            <div className="fixed bottom-5 left-5">
                <RoundedButton page={"/"} value={"← Home"} />
            </div>
        </div>
    )
}