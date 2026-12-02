import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NextSeo } from "next-seo";
import { categories, projects } from "@/docs/projectsContent";

const DESCRIPTION =
  "Apps and Claude connectors built by RezPoint: BankingBook, Korimal, RezPoint MCP, DashMode, Hotwyre, Ultimate Watchlist and more.";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category.includes(activeCategory));

  return (
    <>
      <NextSeo
        title="RezPoint | Projects"
        description={DESCRIPTION}
        canonical="https://www.rezpoint.xyz/projects"
        openGraph={{
          url: "https://www.rezpoint.xyz/projects",
          title: "RezPoint | Projects",
          description: DESCRIPTION,
          images: [{ url: "https://www.rezpoint.xyz/icon.png", width: 500, height: 500, alt: "RezPoint logo", type: "image/png" }],
          siteName: "RezPoint",
        }}
      />

      <div className="mx-auto max-w-page px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="font-headings text-[clamp(2.25rem,1.7rem+2vw,3.25rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
          Projects
        </h1>
        <p className="mt-4 max-w-[40em] text-lg leading-relaxed text-body">
          Apps and connectors I&apos;ve designed and built, across the web, iPhone, Android and the Mac.
        </p>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by platform">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] rounded-m border px-4 text-sm font-semibold ${
                  isActive ? "border-ink bg-ink text-white" : "border-rule bg-white text-body hover:border-ink/30 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"} shown
        </p>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <li key={project.id} className="flex flex-col overflow-hidden rounded-l border border-rule bg-white">
              <div
                className="flex h-36 items-center justify-center border-b border-rule"
                style={{ backgroundColor: `${project.accentColor}12` }}
              >
                <Image
                  src={project.logo}
                  alt=""
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-m object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-headings text-xl font-semibold text-ink">{project.title}</h2>
                <p className="mt-1 text-sm text-muted">{project.category.join(" · ")}</p>
                <p className="mt-4 flex-1 leading-relaxed text-body">{project.description}</p>
                <p className="mt-4 text-sm text-muted">
                  <span className="sr-only">Built with </span>
                  {project.tech.join(", ")}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule pt-4 text-sm font-semibold">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-action underline hover:text-action-hover">
                      Visit {project.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-muted">Coming soon</span>
                  )}
                  {project.docs?.map((doc) => (
                    <Link key={doc.path} href={doc.path} className="text-body underline hover:text-ink">
                      {doc.title}
                      <span className="sr-only"> for {project.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <section aria-labelledby="cta-title" className="mt-16 border-t border-rule pt-10">
          <h2 id="cta-title" className="font-headings text-2xl font-semibold text-ink">
            Have a project in mind?
          </h2>
          <p className="mt-2 text-body">Tell me about your business and what you need, and I&apos;ll reply with a quote.</p>
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-[48px] items-center rounded-m bg-action px-6 font-semibold text-white no-underline hover:bg-action-hover"
          >
            Request a quote
          </Link>
        </section>
      </div>
    </>
  );
}
