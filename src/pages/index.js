import Link from "next/link";
import { NextSeo, OrganizationJsonLd } from "next-seo";
import { ABOUT, HERO, SERVICES, STARTING_PRICES } from "@/docs/homeContent";

const DESCRIPTION =
  "RezPoint builds small-business websites, redesigns, and lead-focused pages that help you look more professional and generate more inquiries.";

export default function Home() {
  return (
    <>
      <NextSeo
        title="RezPoint | Small Business Website Development"
        description={DESCRIPTION}
        canonical="https://www.rezpoint.xyz/"
        openGraph={{
          url: "https://www.rezpoint.xyz/",
          title: "RezPoint | Small Business Website Development",
          description: DESCRIPTION,
          images: [{ url: "https://www.rezpoint.xyz/icon.png", width: 500, height: 500, alt: "RezPoint logo", type: "image/png" }],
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

      <section aria-labelledby="hero-title" className="mx-auto grid max-w-page items-start gap-12 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pt-24">
        <div>
          <p className="text-sm font-medium text-muted">{HERO.note}</p>
          <h1
            id="hero-title"
            className="mt-4 max-w-[15ch] font-headings text-[clamp(2.4rem,1.6rem+3vw,4rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink"
          >
            {HERO.title}
          </h1>
          <p className="mt-6 max-w-[34em] text-lg leading-relaxed text-body">{HERO.subheading}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={HERO.primaryCta.href}
              className="inline-flex min-h-[48px] items-center rounded-m bg-action px-6 text-base font-semibold text-white no-underline hover:bg-action-hover"
            >
              {HERO.primaryCta.label}
            </Link>
            <Link
              href={HERO.secondaryCta.href}
              className="inline-flex min-h-[48px] items-center rounded-m border border-rule bg-white px-6 text-base font-semibold text-ink no-underline hover:border-ink/30"
            >
              {HERO.secondaryCta.label}
            </Link>
          </div>
        </div>

        <dl className="border-t border-rule md:mt-10">
          {ABOUT.map((item) => (
            <div key={item.id} className="border-b border-rule py-5">
              <dt className="font-headings text-lg font-semibold text-ink">{item.title}</dt>
              <dd className="mt-1 leading-relaxed text-body">{item.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="prices-title" className="border-t border-rule bg-white">
        <div className="mx-auto max-w-page px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="prices-title" className="font-headings text-2xl font-semibold text-ink">
              Starting prices
            </h2>
            <Link href="/pricing" className="font-semibold text-action underline hover:text-action-hover">
              What each package includes
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-rule">
            {STARTING_PRICES.map((p) => (
              <li key={p.id} className="sm:px-8 sm:first:pl-0">
                <p className="text-sm text-muted">{p.label}</p>
                <p className="mt-1 font-headings text-3xl font-semibold text-ink">
                  <span className="text-base font-medium text-muted">From </span>
                  {p.value}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">Prices are in Canadian dollars. Every project gets a written quote before work begins.</p>
        </div>
      </section>

      <section aria-labelledby="services-title" className="border-t border-rule">
        <div className="mx-auto grid max-w-page gap-8 px-5 py-14 sm:px-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="services-title" className="font-headings text-2xl font-semibold text-ink">
              What I can build for you
            </h2>
            <p className="mt-3 max-w-[30em] leading-relaxed text-body">
              Most projects combine a few of these. Tell me what you need and I&apos;ll suggest the simplest setup that does
              the job.
            </p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s} className="border-b border-rule py-3 font-medium text-ink">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work-title" className="border-t border-rule">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-6 px-5 py-14 sm:px-8">
          <div>
            <h2 id="work-title" className="font-headings text-2xl font-semibold text-ink">
              Apps I&apos;ve built
            </h2>
            <p className="mt-2 max-w-[40em] leading-relaxed text-body">
              RezPoint also designs and builds its own apps, including BankingBook, Korimal and the RezPoint MCP
              connector for Claude.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center rounded-m border border-rule bg-white px-5 font-semibold text-ink no-underline hover:border-ink/30"
          >
            See projects
          </Link>
        </div>
      </section>
    </>
  );
}
