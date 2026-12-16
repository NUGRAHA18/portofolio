import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiGithub } from "react-icons/si";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from "@/lib/projects";
import { SITE_CONFIG } from "@/data/site";
import { ProjectSchematic } from "@/components/ProjectSchematic";
import { BrushUnderline } from "@/components/DoodleAccents";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getAllProjects()).map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Not Found — ${SITE_CONFIG.shortMark}`,
    };
  }

  return {
    title: `${project.title} (${project.id}) — ${SITE_CONFIG.shortMark}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const allProjects = await getAllProjects();
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(allProjects, project.slug);
  const linkEntries = project.links
    ? [
        { label: "GitHub Repository", url: project.links.github },
        { label: "Live Demo", url: project.links.liveDemo },
        { label: "Technical Documentation", url: project.links.documentation },
        { label: "Paper / Report", url: project.links.paper },
      ].filter((item): item is { label: string; url: string } => Boolean(item.url))
    : [];

  return (
    <article className="bg-canvas zine-dot-bg">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 font-mono text-xs uppercase tracking-wider">
          <Link
            href="/archive"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-subtle bg-panel px-4 py-1.5 text-ink-secondary transition-colors hover:border-lime hover:text-ink"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Project Archive</span>
          </Link>
          <span className="rounded-full border border-subtle bg-panel px-3.5 py-1 text-ink-muted">
            DOSSIER // {project.id} · {project.year}
          </span>
        </div>

        {/* 1. Project Header Panel */}
        <header className="rounded-3xl border border-strong bg-panel p-6 zine-panel-shadow sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                <span className="rounded-full bg-lime px-3 py-0.5 font-bold text-lime-ink">
                  {project.id}
                </span>
                <span className="rounded-full border border-purple/40 bg-purple/10 px-3 py-0.5 text-purple">
                  {project.category}
                </span>
                {project.secondaryCategories?.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-subtle bg-card px-2.5 py-0.5 text-[11px] text-ink-muted"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <div className="mt-5 inline-block">
                <h1 className="font-marker text-4xl leading-none tracking-wide text-ink sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>
                <BrushUnderline className="mt-1.5 h-3 w-44 text-lime" />
              </div>

              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-cyan sm:text-sm">
                {project.subtitle}
              </p>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.summary}
              </p>
            </div>

            <aside className="rounded-2xl border border-subtle bg-card p-5 lg:col-span-4">
              <p className="border-b border-subtle pb-2.5 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                Specimen Metadata
              </p>
              <dl className="mt-4 space-y-3 font-mono text-xs">
                <div className="flex justify-between gap-4 border-b border-subtle pb-2">
                  <dt className="text-ink-muted">Year</dt>
                  <dd className="text-ink">{project.year}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-subtle pb-2">
                  <dt className="text-ink-muted">Status</dt>
                  <dd className="flex items-center gap-1.5 text-ink">
                    <span className="inline-block h-2 w-2 rounded-full bg-lime" />
                    <span>{project.status}</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-subtle pb-2">
                  <dt className="text-ink-muted">Primary Domain</dt>
                  <dd className="text-right text-ink">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-subtle bg-panel px-2.5 py-0.5 text-[10px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </header>

        {/* Placeholder Notice (if present) */}
        {project.isPlaceholderData && project.placeholderNotice && (
          <div className="mt-6 rounded-2xl border border-yellow/50 bg-panel px-5 py-3.5 font-mono text-xs leading-relaxed text-ink-secondary">
            <span className="font-bold uppercase tracking-wider text-yellow">
              [Draft Notice]{" "}
            </span>
            {project.placeholderNotice}
          </div>
        )}

        {/* Dossier Content Sections */}
        <div className="mt-8 space-y-6">
          {/* 2. Project Overview */}
          {project.overview && (
            <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-lime-text">
                    01 // Project Overview
                  </p>
                  <h2 className="mt-2 font-marker text-2xl tracking-wide text-ink">
                    Context &amp; Objectives
                  </h2>
                </div>

                <div className="space-y-6 lg:col-span-8">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-cyan">
                        Background
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.overview.background}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-purple">
                        Problem Statement
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.overview.problem}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                      Core Objectives
                    </h3>
                    <ul className="mt-3 divide-y divide-subtle rounded-2xl border border-subtle bg-card px-5">
                      {project.overview.objectives.map((goal, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-ink"
                        >
                          <span className="font-mono text-xs font-bold text-lime-text">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 3. Technical Information */}
          {project.technical && (
            <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-purple">
                    02 // Technical Spec
                  </p>
                  <h2 className="mt-2 font-marker text-2xl tracking-wide text-ink">
                    Architecture &amp; Stack
                  </h2>
                </div>

                <div className="space-y-6 lg:col-span-8">
                  <div className="rounded-2xl border-l-4 border-lime bg-card p-5">
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                      System Architecture
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink">
                      {project.technical.architectureSummary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                        Tools &amp; Frameworks
                      </h3>
                      <ul className="mt-3 space-y-2 font-mono text-xs text-ink-secondary">
                        {project.technical.toolsAndFrameworks.map((tool) => (
                          <li key={tool} className="flex items-center gap-2">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
                            <span>{tool}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                        Personal Contribution
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {project.technical.personalContribution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 4. Development Process */}
          {project.process && (
            <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                    03 // Development Log
                  </p>
                  <h2 className="mt-2 font-marker text-2xl tracking-wide text-ink">
                    Process &amp; Decisions
                  </h2>
                </div>

                <div className="space-y-6 lg:col-span-8">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                      Execution Phases
                    </h3>
                    <ol className="mt-3 space-y-2.5">
                      {project.process.phases.map((phase, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 rounded-2xl border border-subtle bg-card px-4 py-3 text-sm text-ink-secondary"
                        >
                          <span className="font-mono text-xs font-semibold text-lime-text">
                            [{String(idx + 1).padStart(2, "0")}]
                          </span>
                          <span>{phase}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-yellow">
                        Technical Challenges
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.process.challenges.map((challenge, idx) => (
                          <li key={idx}>— {challenge}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-lime-text">
                        Implemented Solutions
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.process.solutions.map((solution, idx) => (
                          <li key={idx}>→ {solution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {project.process.architectureDecisions.length > 0 && (
                    <div className="rounded-2xl border border-purple/50 bg-card p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-purple">
                        Key Architecture Decisions
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
                        {project.process.architectureDecisions.map((dec, idx) => (
                          <li key={idx}>• {dec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* 5. Visual Documentation */}
          {project.visuals && project.visuals.length > 0 && (
            <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-lime-text">
                    04 // Visual Artifacts
                  </p>
                  <h2 className="mt-2 font-marker text-2xl tracking-wide text-ink">
                    Schematics &amp; Captures
                  </h2>
                </div>

                <div className="space-y-6 lg:col-span-8">
                  {project.visuals.map((item) => (
                    <figure
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-subtle bg-card"
                    >
                      {item.schematic ? (
                        <ProjectSchematic variant={item.schematic} className="rounded-none border-x-0 border-t-0" />
                      ) : (
                        <div className="flex min-h-[190px] flex-col items-center justify-center border-b border-subtle bg-canvas p-8 text-center zine-dot-bg">
                          <span className="rounded-full border border-dashed border-ink-muted px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                            Screenshot / Media Slot
                          </span>
                          <p className="mt-3 max-w-md font-mono text-xs text-ink-secondary">
                            {item.caption}
                          </p>
                        </div>
                      )}
                      <figcaption className="flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center">
                        <span className="font-sans text-sm font-semibold text-ink">
                          {item.title}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          {item.kind.replace("-", " ")}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 6. Results & Learning */}
          {project.results && (
            <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-purple">
                    05 // Evaluation
                  </p>
                  <h2 className="mt-2 font-marker text-2xl tracking-wide text-ink">
                    Results &amp; Takeaways
                  </h2>
                </div>

                <div className="space-y-6 lg:col-span-8">
                  <div className="rounded-2xl border border-subtle bg-card p-5">
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                      Current Outcome
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink">
                      {project.results.outcome}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="border-b border-subtle pb-2 font-mono text-[11px] uppercase tracking-widest text-lime-text">
                        Lessons Learned
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.results.learnings.map((item, idx) => (
                          <li key={idx}>+ {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-subtle bg-card p-5">
                      <h3 className="border-b border-subtle pb-2 font-mono text-[11px] uppercase tracking-widest text-yellow">
                        Known Limitations
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.results.limitations.map((item, idx) => (
                          <li key={idx}>! {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 7. External Links */}
          {linkEntries.length > 0 && (
            <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                    06 // References
                  </p>
                  <h2 className="mt-2 font-marker text-2xl tracking-wide text-ink">
                    External Links
                  </h2>
                </div>

                <div className="flex flex-wrap gap-3 lg:col-span-8">
                  {linkEntries.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-lime px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-lime-ink transition-transform hover:-translate-y-0.5"
                    >
                      {link.label.toLowerCase().includes("github") && (
                        <SiGithub aria-hidden="true" className="h-4 w-4" />
                      )}
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Next / Previous Dossier Navigation */}
        {(prev || next) && (
          <nav
            aria-label="Adjacent project navigation"
            className="mt-8 grid grid-cols-1 divide-y divide-subtle overflow-hidden rounded-3xl border border-strong bg-panel sm:grid-cols-2 sm:divide-x sm:divide-y-0"
          >
            {prev && (
              <Link
                href={`/projects/${prev.slug}`}
                className="group flex flex-col justify-between p-6 transition-colors hover:bg-card"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  ← Previous Dossier ({prev.id})
                </span>
                <span className="mt-2 font-sans text-xl font-bold tracking-tight text-ink group-hover:text-lime-text">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group flex flex-col items-start justify-between p-6 text-left transition-colors hover:bg-card sm:items-end sm:text-right"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Next Dossier ({next.id}) →
                </span>
                <span className="mt-2 font-sans text-xl font-bold tracking-tight text-ink group-hover:text-lime-text">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </article>
  );
}
