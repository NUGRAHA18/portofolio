import type { Metadata } from "next";
import { Suspense } from "react";
import {
  getAllProjects,
  getAllTechnologies,
  getAllYears,
} from "@/lib/projects";
import { SITE_CONFIG } from "@/data/site";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";
import { BrushUnderline, StarDoodle } from "@/components/DoodleAccents";

export const metadata: Metadata = {
  title: `Project Archive — ${SITE_CONFIG.shortMark}`,
  description:
    "Searchable digital archive of Informatics engineering projects, AI experiments, software tooling, and IoT prototypes.",
};

export default async function ArchivePage() {
  const projects = await getAllProjects();
  const years = getAllYears(projects);
  const technologies = getAllTechnologies(projects);

  return (
    <section className="min-h-screen bg-canvas zine-dot-bg">
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        {/* Archive Masthead */}
        <div className="pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span className="text-purple">ARCHIVE // FULL CATALOG</span>
            <span>{String(projects.length).padStart(2, "0")} SPECIMENS</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <StarDoodle className="h-8 w-8 shrink-0 text-lime-text" />
            <div className="inline-block">
              <h1 className="font-marker text-4xl tracking-wide text-ink sm:text-5xl lg:text-6xl">
                PROJECT ARCHIVE
              </h1>
              <BrushUnderline className="mt-1 h-3.5 w-48 text-lime" />
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Complete catalog of coursework systems, experimental prototypes, and
            independent builds. Filter by domain, year, or technology stack.
          </p>
        </div>

        {/* Interactive Search & Filter Explorer */}
        <div>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-subtle bg-panel p-8 font-mono text-xs uppercase tracking-wider text-ink-muted">
                Loading archive index...
              </div>
            }
          >
            <ArchiveExplorer
              projects={projects}
              years={years}
              technologies={technologies}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
