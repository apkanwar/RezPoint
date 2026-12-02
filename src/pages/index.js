import { NextSeo, OrganizationJsonLd } from "next-seo";
import { FEATURES, STATS, HEADLINE } from "@/docs/homeContent";
import Headline from "@/components/headline";
import FeatureStatGrid from "@/components/features";


export default function Home() {
  return (
    <>
      <NextSeo
        title="RezPoint | Small Business Website Development"
        description="RezPoint builds small-business websites, redesigns, and lead-focused pages that help you look more professional and generate more inquiries."
        canonical="https://www.rezpoint.xyz/"
        openGraph={{
          url: "https://www.rezpoint.xyz/",
          title: "RezPoint | Small Business Website Development",
          description:
            "RezPoint builds small-business websites, redesigns, and lead-focused pages that help you look more professional and generate more inquiries.",
          images: [
            {
              url: "https://www.rezpoint.xyz/icon.png",
              width: 500,
              height: 500,
              alt: "RezPoint Banner Light",
              type: "image/png",
            },
          ],
          siteName: "RezPoint",
        }}
      />

      <OrganizationJsonLd
        type="Organization"
        id="https://www.rezpoint.xyz/#organization"
        name="RezPoint Inc."
        url="https://www.rezpoint.xyz/"
        logo="https://www.rezpoint.xyz/icon.png"
        description="RezPoint builds small-business websites, apps and Claude connectors."
      />

      <div className="relative min-h-screen w-screen overflow-hidden font-dText text-[#0d1526]">

        <section className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-6 pb-24 pt-[110px] md:grid-cols-2 md:px-14 min-h-[calc(100vh-66px)]">
          <div className="flex flex-col items-start">
            <Headline
              lines={HEADLINE.lines}
              accentWords={HEADLINE.accentWords}
              subheading={HEADLINE.subheading}
              primaryCta={HEADLINE.primaryCta}
              secondaryCta={HEADLINE.secondaryCta}
            />
          </div>

          <FeatureStatGrid features={FEATURES} stats={STATS} accentColor="#0099FF" />
        </section>

      </div>
    </>
  );
}
