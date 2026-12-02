import Link from "next/link";
import { Check } from "lucide-react";
import { NextSeo } from "next-seo";
import {
  PRICING_INTRO,
  PRICING_TIERS,
  SHARED_INCLUSIONS,
} from "@/docs/pricingContent";

export default function PricingPage() {
  return (
    <>
      <NextSeo
        title="RezPoint | Website Pricing for Small Businesses"
        description="Starting pricing in Canadian dollars for small-business websites, redesigns, and growth-focused builds from RezPoint."
        canonical="https://www.rezpoint.xyz/pricing"
        openGraph={{
          url: "https://www.rezpoint.xyz/pricing",
          title: "RezPoint | Website Pricing for Small Businesses",
          description:
            "Starting pricing for small-business websites, redesigns, and growth-focused builds from RezPoint.",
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

      <div className="pt-16 relative min-h-screen overflow-hidden bg-[#f5f8ff] font-dText text-[#0d1526]">
        <div className="relative z-10 mx-auto max-w-7xl px-8 py-24">
          {/* Heading */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-headings font-bold leading-none text-[#0d1526]">
              Pricing
            </h1>
            <p className="mt-4 text-lg leading-7">
              {PRICING_INTRO.description}
            </p>
          </div>

          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <article
                key={tier.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white p-6 shadow-[0_8px_30px_rgba(0,20,80,0.08)]"
              >
                <div className="flex min-h-[210px] flex-col">
                  <h2 className="font-dText text-3xl font-bold tracking-[-0.03em] text-[#0d1526]">
                    {tier.name}
                  </h2>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="rounded-full bg-[#e0f4ff] px-3 py-1 font-dText text-xs font-semibold uppercase tracking-[0.12em] text-eazy-main-100">
                      Starting at
                    </span>
                    <p className="font-main text-4xl font-extrabold leading-none text-eazy-main-100">
                      {tier.price}
                    </p>
                  </div>

                  <p className="mt-6 font-dText text-base leading-7 text-[#3a4a6b]">
                    {tier.bestFor}
                  </p>
                </div>

                <ul className="mt-1 grid flex-1 content-start gap-3">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-dText text-sm leading-6 text-[#3a4a6b]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#e8f7ec] text-[#16c76e]">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-eazy-main-100 px-6 py-3.5 text-sm font-headings font-bold tracking-[0.04em] text-artic-blue shadow-[0_12px_30px_rgba(0,153,255,0.35)] transition-all duration-300 hover:bg-[#00c1ff] hover:shadow-[0_18px_40px_rgba(0,193,255,0.45)]"
                >
                  Request a Quote
                </Link>
              </article>
            ))}
          </section>

          <section className="mt-12 flex justify-center">
            <div className="w-full max-w-xl text-center rounded-2xl border border-black/10 bg-white p-6 shadow-[0_8px_30px_rgba(0,20,80,0.08)]">
              <h3 className="font-headings text-2xl font-bold leading-tight text-custom-black tracking-tight">
                What is Included in Every Project
              </h3>
              <ul className="mt-5 grid gap-3">
                {SHARED_INCLUSIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-dText text-sm leading-6 text-[#3a4a6b]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#e8f7ec] text-[#16c76e]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <p className="mt-8 text-center font-dText text-sm text-[#3a4a6b]">
            Prices are in Canadian dollars. Every project gets a written quote before work begins.
          </p>
        </div>
      </div>
    </>
  );
}
