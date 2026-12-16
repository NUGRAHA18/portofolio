import Link from "next/link";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { AboutAvatarIllustration } from "./StudioCharacterSvg";
import { BoltDoodle, CurvedArrowDoodle } from "./DoodleAccents";

export function AboutSection({ totalProjects }: { totalProjects: number }) {
  const totalDomains = PROJECT_CATEGORIES.length;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Main ABOUT ME Rounded Container matching referensi.jpeg */}
        <div className="relative rounded-3xl border border-strong bg-panel p-6 zine-panel-shadow sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Avatar + Left Margin Annotation */}
            <div className="flex flex-col items-center gap-4 sm:flex-row lg:col-span-3 lg:justify-start">
              <div className="hidden -rotate-6 flex-col items-end font-hand text-base leading-tight text-ink-muted xl:flex">
                <span>
                  Same
                  <br />
                  Builder,
                  <br />
                  New
                  <br />
                  Systems
                </span>
                <CurvedArrowDoodle className="mt-1 h-6 w-8 text-lime-text" />
              </div>

              <div className="h-44 w-44 shrink-0 overflow-hidden rounded-2xl border-2 border-strong bg-card sm:h-48 sm:w-48">
                <AboutAvatarIllustration />
              </div>
            </div>

            {/* Bio Narrative */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <BoltDoodle className="h-6 w-5 text-yellow" />
                <h2
                  id="about-heading"
                  className="font-marker text-2xl tracking-wide text-ink sm:text-3xl"
                >
                  {SITE_CONFIG.about.heading}
                </h2>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {SITE_CONFIG.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/archive"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-purple px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-purple hover:text-white"
                >
                  <span>Explore Full Archive</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* 3 Truthful Archive Stat Columns matching referensi.jpeg */}
            <div className="grid grid-cols-3 divide-x divide-subtle border-t border-subtle pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
              <div className="px-3 text-center">
                <p className="font-mono text-2xl font-bold text-ink sm:text-3xl">
                  {String(totalProjects).padStart(2, "0")}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-ink-muted">
                  Projects
                  <br />
                  Archived
                </p>
              </div>
              <div className="px-3 text-center">
                <p className="font-mono text-2xl font-bold text-lime-text sm:text-3xl">
                  {String(totalDomains).padStart(2, "0")}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-ink-muted">
                  Informatics
                  <br />
                  Domains
                </p>
              </div>
              <div className="px-3 text-center">
                <p className="font-mono text-xl font-bold text-purple sm:text-2xl">
                  23—26
                </p>
                <p className="mt-1.5 text-xs leading-snug text-ink-muted">
                  Years of
                  <br />
                  Exploration
                </p>
              </div>
            </div>
          </div>

          {/* Lower Informatics Depth: Exploration Fields + Trajectory */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-subtle pt-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                Active Informatics Focus
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SITE_CONFIG.about.explorationAreas.map((area) => (
                  <div
                    key={area.code}
                    className="rounded-2xl border border-subtle bg-card p-4"
                  >
                    <span className="font-mono text-xs font-semibold text-lime-text">
                      {area.code}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-ink">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {area.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                Learning Trajectory [Editable]
              </p>
              <div className="mt-4 space-y-3">
                {SITE_CONFIG.about.timeline.map((item) => (
                  <div
                    key={item.period}
                    className="rounded-2xl border border-subtle bg-card p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-sm font-bold text-ink">
                        {item.label}
                      </span>
                      <span className="rounded-full bg-panel px-2.5 py-0.5 font-mono text-[10px] text-purple">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
