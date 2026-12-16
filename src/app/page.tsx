import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { SITE_CONFIG } from "@/data/site";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AboutSection } from "@/components/AboutSection";
import { HomeProjectIndex } from "@/components/HomeProjectIndex";
import { HeroCharacterIllustration } from "@/components/StudioCharacterSvg";
import {
  BrushUnderline,
  CrownDoodle,
  CurvedArrowDoodle,
} from "@/components/DoodleAccents";

export default async function HomePage() {
  const allProjects = await getAllProjects();
  const featuredProjects = allProjects.filter((p) => p.featured);

  return (
    <div className="relative overflow-hidden zine-dot-bg">
      {/* Subtle Zine Corner Paint Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -right-24 h-80 w-80 rounded-full bg-purple/15 blur-3xl"
      />

      {/* Hero Section matching referensi.jpeg */}
      <section className="relative mx-auto max-w-[1360px] px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-10 lg:pt-16">
        {/* Handwritten margin annotations on wide viewports */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-2 hidden -rotate-12 font-hand text-lg leading-tight text-ink-muted 2xl:block"
        >
          Creative
          <br />
          Builder
          <br />
          Problem Solver
          <br />
          Always Learning
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-32 right-2 hidden rotate-6 text-right font-hand text-xl leading-tight text-ink-muted 2xl:block"
        >
          Ideas
          <br />
          To
          <br />
          Reality
          <br />
          <span className="font-mono text-base text-cyan">&lt;/&gt;</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Handwritten Greeting + Marker Display Name + Bio + Pill CTAs */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="-rotate-6 font-hand text-3xl font-semibold text-ink sm:text-4xl">
                {SITE_CONFIG.hero.greeting}
              </span>
              <CurvedArrowDoodle className="h-7 w-9 text-ink-secondary" />
            </div>

            <div className="relative mt-1 inline-block">
              <CrownDoodle className="absolute -top-8 -right-10 h-10 w-12 rotate-12 text-yellow sm:-top-9 sm:-right-12 sm:h-11 sm:w-14" />
              <h1 className="font-marker text-[clamp(3.6rem,9vw,6.2rem)] leading-[0.9] tracking-wide text-ink">
                {SITE_CONFIG.hero.displayName}
              </h1>
              <BrushUnderline className="mt-1 h-4 w-full text-lime" />
            </div>

            <p className="mt-5 font-sans text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {SITE_CONFIG.hero.subtitle}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {SITE_CONFIG.hero.lead}
            </p>

            {/* Inline Tech Stack Dot Strip */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-ink sm:text-sm">
              {SITE_CONFIG.hero.stackLine.map((item, idx) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      idx % 2 === 0 ? "bg-lime" : "bg-purple"
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Pill CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-lime px-6 py-3 text-sm font-bold text-lime-ink transition-transform duration-150 hover:-translate-y-0.5"
              >
                <span>View My Work</span>
                <span aria-hidden="true">→</span>
              </a>

              <Link
                href="/archive"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-purple bg-panel px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-purple hover:text-white"
              >
                <span>Open Archive</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <p className="mt-5 font-mono text-[11px] text-ink-muted">
              {SITE_CONFIG.hero.note}
            </p>
          </div>

          {/* Right Column: Speech Bubble + Illustrated Studio Character */}
          <div className="relative flex flex-col items-center lg:col-span-6 lg:items-end">
            <div className="relative w-full max-w-[440px]">
              {/* Cyan Comic Speech Bubble matching referensi.jpeg */}
              <div className="animate-float-slow absolute -top-2 left-0 z-10 max-w-[175px] -rotate-6 rounded-[28px] border-2 border-strong bg-cyan px-4 py-3 text-center shadow-md sm:left-4">
                <p className="font-marker text-xs leading-tight tracking-wide text-[#0A0B0F] sm:text-sm">
                  {SITE_CONFIG.hero.speechBubble}
                </p>
              </div>

              <div className="mx-auto rounded-3xl border border-subtle/60 bg-panel/30 p-2 sm:p-4">
                <HeroCharacterIllustration />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full border border-subtle bg-panel px-4 py-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-lime hover:text-ink"
          >
            <span className="h-2 w-2 rounded-full bg-lime" />
            <span>Scroll Down · {String(allProjects.length).padStart(2, "0")} Indexed Works</span>
          </a>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <FeaturedProjectsSection projects={featuredProjects} />

      {/* My Skills Icon Strip */}
      <SkillsSection />

      {/* About Me Studio Panel */}
      <AboutSection totalProjects={allProjects.length} />

      {/* Interactive Project Ledger */}
      <HomeProjectIndex projects={allProjects} />
    </div>
  );
}
