import Link from "next/link";
import { NextSeo } from "next-seo";
import { PRICING_INTRO, PRICING_TIERS, SHARED_INCLUSIONS } from "@/docs/pricingContent";

const DESCRIPTION = "Starting prices in Canadian dollars for small-business websites, redesigns, and growth-focused builds from RezPoint.";

export default function PricingPage() {
  return (
    <>
      <NextSeo
        title="RezPoint | Website Pricing for Small Businesses"
        description={DESCRIPTION}
        canonical="https://www.rezpoint.xyz/pricing"
        openGraph={{
          url: "https://www.rezpoint.xyz/pricing",
          title: "RezPoint | Website Pricing for Small Businesses",
          description: DESCRIPTION,
          images: [{ url: "https://www.rezpoint.xyz/icon.png", width: 500, height: 500, alt: "RezPoint logo", type: "image/png" }],
          siteName: "RezPoint",
        }}
      />

      <div className="mx-auto max-w-page px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="font-headings text-[clamp(2.25rem,1.7rem+2vw,3.25rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
          Pricing
        </h1>
        <p className="mt-4 max-w-[40em] text-lg leading-relaxed text-body">{PRICING_INTRO.description}</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <article key={tier.id} className="flex flex-col rounded-l border border-rule bg-white p-6" aria-labelledby={`${tier.id}-title`}>
              <h2 id={`${tier.id}-title`} className="font-headings text-2xl font-semibold text-ink">
                {tier.name}
              </h2>
              <p className="mt-3 font-headings text-3xl font-semibold text-ink">
                <span className="text-base font-medium text-muted">From </span>
                {tier.price}
              </p>
              <p className="mt-4 leading-relaxed text-body">{tier.bestFor}</p>
              <ul className="mt-5 flex-1 border-t border-rule">
                {tier.deliverables.map((item) => (
                  <li key={item} className="border-b border-rule py-3 text-[15px] leading-relaxed text-body">
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-m bg-action px-5 font-semibold text-white no-underline hover:bg-action-hover"
              >
                Request a quote
              </Link>
            </article>
          ))}
        </div>

        <section aria-labelledby="included-title" className="mt-16 grid gap-6 border-t border-rule pt-10 md:grid-cols-[0.9fr_1.1fr]">
          <h2 id="included-title" className="font-headings text-2xl font-semibold text-ink">
            Included in every project
          </h2>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {SHARED_INCLUSIONS.map((item) => (
              <li key={item} className="border-b border-rule py-3 font-medium text-ink">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 max-w-[48em] text-sm leading-relaxed text-muted">
          Prices are in Canadian dollars and are starting points. Every project gets a written quote based on its scope
          before any work begins.
        </p>
      </div>
    </>
  );
}
