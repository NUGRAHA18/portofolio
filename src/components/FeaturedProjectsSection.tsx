import Link from "next/link";
import type { ProjectEntry } from "@/data/projects";
import { ProjectSchematic } from "./ProjectSchematic";
import { SquiggleStroke, StarDoodle } from "./DoodleAccents";

interface FeaturedProjectsSectionProps {
  projects: ProjectEntry[];
}

const BADGE_STYLES = [
  "border-cyan/40 bg-cyan/10 text-cyan",
  "border-purple/40 bg-purple/10 text-purple",
  "border-lime/50 bg-lime/15 text-lime-text",
  "border-yellow/50 bg-yellow/15 text-yellow",
];

export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projects" aria-labelledby="featured-projects-heading" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Rounded Studio Panel matching referensi.jpeg */}
        <div className="rounded-3xl border border-strong bg-panel p-6 zine-panel-shadow sm:p-8 lg:p-10">
          {/* Panel Header */}
          <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <StarDoodle className="h-7 w-7 shrink-0 text-purple" />
                <h2
                  id="featured-projects-heading"
                  className="font-marker text-2xl tracking-wide text-ink sm:text-3xl lg:text-4xl"
                >
                  FEATURED PROJECTS
                </h2>
                <SquiggleStroke className="hidden h-4 w-20 text-lime sm:block" />
              </div>
              <p className="mt-2 text-sm text-ink-secondary sm:pl-10">
                Selected Informatics builds, AI pipelines, and experimental systems.
              </p>
            </div>

            <Link
              href="/archive"
              className="inline-flex min-h-[38px] items-center gap-2 self-start font-mono text-xs font-semibold uppercase tracking-wider text-lime-text transition-colors hover:underline sm:self-auto"
            >
              <span>View All Projects</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* 4-Card Showcase Grid (matching referensi.jpeg) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((project, index) => {
              const badgeStyle = BADGE_STYLES[index % BADGE_STYLES.length];
              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-subtle bg-card transition-all duration-200 hover:-translate-y-1 hover:border-lime"
                >
                  <div>
                    {/* Visual Preview Frame */}
                    <div className="border-b border-subtle bg-canvas/80 p-3">
                      <ProjectSchematic
                        variant={project.schematicVariant}
                        compact
                        className="border-none"
                      />
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeStyle}`}
                        >
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {project.year}
                        </span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-2">
                        <h3 className="font-sans text-lg font-bold tracking-tight text-ink group-hover:text-lime-text">
                          {project.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-sm text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime-text"
                        >
                          ↗
                        </span>
                      </div>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-subtle px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted sm:px-5">
                    <span>{project.id}</span>
                    <span>{project.techStack.slice(0, 2).join(" · ")}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
