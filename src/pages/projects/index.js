import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects, categories } from "@/docs/projectsContent";
import { NextSeo } from "next-seo";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category.includes(activeCategory));

  return (
    <>
      <NextSeo
        title="RezPoint | Projects"
        description="Apps, Claude connectors and websites built by RezPoint: Korimal, RezPoint MCP, DashMode, Hotwyre, Ultimate Watchlist and more."
        canonical="https://www.rezpoint.xyz/projects"
        openGraph={{
          url: "https://www.rezpoint.xyz/projects",
          title: "RezPoint | Projects",
          description:
            "Apps, Claude connectors and websites built by RezPoint: Korimal, RezPoint MCP, DashMode, Hotwyre, Ultimate Watchlist and more.",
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
              Our
              <span className="pl-3 text-eazy-main-100/15 [-webkit-text-stroke:1px_#0099FF] text-transparent">
                Work
              </span>
            </h1>
            <p className="mt-4 text-lg leading-7">
              A selection of apps I&apos;ve designed and built, from budgeting and language-learning apps to Claude
              connectors and iPhone utilities.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-12 flex flex-wrap gap-3">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold tracking-[0.02em] transition-all duration-200 ${isActive
                    ? "border-eazy-main-100 bg-eazy-main-100 text-white shadow-[0_10px_28px_rgba(0,153,255,0.25)]"
                    : "border-[#e1e8f5] bg-white text-[#3a4a6b] hover:border-eazy-main-100/50 hover:text-eazy-main-100"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <h2 className="sr-only">Project list</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => {
              const isHovered = hoveredId === project.id;
              return (
                <div
                  key={project.id}
                  className={`group relative flex h-full flex-col cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_30px_rgba(0,20,80,0.08)] transition-all duration-300}`}
                  style={
                    isHovered
                      ? {
                        borderColor: project.accentColor + "33",
                        boxShadow: `0 18px 46px rgba(0,20,80,0.12), 0 0 0 2px ${project.accentColor}55`,
                      }
                      : undefined
                  }
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div
                    className="relative flex h-44 shrink-0 items-center justify-center overflow-hidden"
                    style={{
                      background: `radial-gradient(ellipse at center, ${project.accentColor}18 0%, #f5f8ff 70%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `linear-gradient(${project.accentColor}0d 1px, transparent 1px), linear-gradient(90deg, ${project.accentColor}0d 1px, transparent 1px)`,
                        backgroundSize: "22px 22px",
                      }}
                    />

                    {project.logo ? (
                      <Image
                        src={project.logo}
                        alt={`${project.title} logo`}
                        width={96}
                        height={96}
                        className="relative h-20 w-20 rounded-xl object-contain drop-shadow-sm"
                      />
                    ) : (
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-white/80 text-lg font-semibold text-[#0d1526] shadow-inner">
                        {project.title?.charAt(0) ?? "•"}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-3 text-2xl font-headings font-bold leading-tight text-custom-black tracking-tight">
                      {project.title}
                    </h3>
                    <div className="mb-5 flex min-h-[56px] flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-0.5 max-h-fit rounded-full bg-green-200 hover:bg-green-300 font-dText font-medium text-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="mb-5 flex-1 text-base leading-relaxed text-[#3a4a6b]">{project.description}</p>

                    {/* Buttons */}
                    <div className="mt-auto flex items-center justify-between border-t border-[#e6ecf5] pt-4">
                      <div className="flex flex-col gap-2">
                        {project.docs?.map((doc) => {
                          const docHref = doc.path.includes("#") ? doc.path : `${doc.path}#top`;

                          return (
                            <Link
                              key={doc.path}
                              href={docHref}
                              className="group inline-flex items-center gap-1.5 rounded-full border border-[#d9e3f5] px-3 py-1 text-xs font-semibold text-[#3a4a6b] transition-all duration-200 hover:border-eazy-main-100 hover:text-eazy-main-100"
                            >
                              {doc.title}
                            </Link>
                          );
                        })}
                      </div>

                      {project.link ? (
                        <Link
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 rounded-full border border-[#d9e3f5] px-3 py-1 text-xs font-semibold text-[#3a4a6b] transition-all duration-200 hover:border-eazy-main-100 hover:text-eazy-main-100"
                        >
                          View Project
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="transition-transform group-hover:translate-x-[3px]"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      ) : (
                        <span className="text-xs font-semibold text-[#b6c2da]">Coming Soon</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-20 text-center">
            <p className="mb-6 text-sm font-dText text-[#3a4a6b]">Have a project in mind?</p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-eazy-main-100 px-8 py-4 text-sm font-headings font-bold tracking-[0.05em] text-artic-blue shadow-[0_12px_30px_rgba(0,153,255,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#00c1ff] hover:shadow-[0_18px_40px_rgba(0,193,255,0.45)]"
            >
              Let&apos;s build together
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="transition-transform group-hover:translate-x-1"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
