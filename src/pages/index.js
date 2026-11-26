import { NextSeo, OrganizationJsonLd } from "next-seo";
import { FEATURES, STATS, TECH, HERO_STATUS, HEADLINE } from "@/docs/homeContent";
import Headline from "@/components/headline";
import TechStrip from "@/components/strip";
import FeatureStatGrid from "@/components/features";
import StatusBadge from "@/components/badge";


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
        name="RezPoint"
        url="https://www.rezpoint.xyz/"
        logo="https://www.rezpoint.xyz/icon.png"
        description="RezPoint builds small-business websites, apps and Claude connectors."
      />

      <main className="relative min-h-screen w-screen overflow-hidden font-dText text-[#0d1526]">

        <section className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-6 pb-24 pt-[110px] md:grid-cols-2 md:px-14 min-h-[calc(100vh-66px)]">
          <div className="flex flex-col items-start">
            <StatusBadge {...HERO_STATUS} />
            <Headline
              lines={HEADLINE.lines}
              accentWord={HEADLINE.accentWord}
              cursiveWord={HEADLINE.cursiveWord}
              subheading={HEADLINE.subheading}
              primaryCta={HEADLINE.primaryCta}
              secondaryCta={HEADLINE.secondaryCta}
            />
          </div>

          <FeatureStatGrid features={FEATURES} stats={STATS} accentColor="#0099FF" />
        </section>

        <TechStrip techList={TECH} />

        <div className="fixed bottom-[42px] left-0 right-0 z-40 h-[3px] bg-gradient-to-r from-transparent via-[#0099FF] to-transparent opacity-60 [animation:fadeIn_1s_ease_1.4s_both]" />
      </main>
    </>
  );
}
