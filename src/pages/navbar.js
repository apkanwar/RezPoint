import Head from "next/head";
import LoginNavbar from "@/components/navbars/loginNavbar";
import OnePageNavbar from "@/components/navbars/onePageNavbar";
import RoundedNavbar from "@/components/navbars/roundedNavbar";
import RoundedButton from "@/components/buttons/roundedButton";

export default function NavbarPage() {
  return (
    <div className="flex flex-col gap-10 my-10">
      <Head>
        <title>Navbars - RezPoint UI</title>
      </Head>

      <LoginNavbar />
      <OnePageNavbar />
      <RoundedNavbar />

      <div className="fixed bottom-5 left-5">
        <RoundedButton page={"/"} value={"← Home"} />
      </div>
    </div>
  )
}