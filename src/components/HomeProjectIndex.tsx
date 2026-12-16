"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectEntry,
} from "@/data/projects";

interface HomeProjectIndexProps {
  projects: ProjectEntry[];
}

export function HomeProjectIndex({ projects }: HomeProjectIndexProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [selectedTech, setSelectedTech] = useState<string>("All");

  const topTechnologies = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.techStack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([name]) => name);
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catMatch =
        selectedCategory === "All" ||
        p.category === selectedCategory ||
        p.secondaryCategories?.includes(selectedCategory);
      const techMatch =
        selectedTech === "All" || p.techStack.includes(selectedTech);
      return catMatch && techMatch;
    });
  }, [projects, selectedCategory, selectedTech]);

  return (
    <section aria-labelledby="project-index-heading" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-subtle bg-panel p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-subtle pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-purple">
                Digital Archive Index
              </span>
              <h2
                id="project-index-heading"
                className="mt-1 font-marker text-2xl tracking-wide text-ink sm:text-3xl"
              >
                PROJECT LEDGER ({String(filtered.length).padStart(2, "0")})
              </h2>
            </div>

            <Link
              href="/archive"
              className="inline-flex min-h-[38px] items-center gap-2 self-start font-mono text-xs font-semibold uppercase tracking-wider text-lime-text hover:underline sm:self-auto"
            >
              <span>Open Searchable Archive</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="grid grid-cols-1 gap-4 border-b border-subtle py-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Category
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className={`min-h-[34px] rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                    selectedCategory === "All"
                      ? "border-lime bg-lime font-semibold text-lime-ink"
                      : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
                  }`}
                >
                  All
                </button>
                {PROJECT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[34px] rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      selectedCategory === category
                        ? "border-lime bg-lime font-semibold text-lime-ink"
                        : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Technology
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedTech("All")}
                  className={`min-h-[34px] rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                    selectedTech === "All"
                      ? "border-purple bg-purple font-semibold text-white"
                      : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
                  }`}
                >
                  Any Tech
                </button>
                {topTechnologies.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className={`min-h-[34px] rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      selectedTech === tech
                        ? "border-purple bg-purple font-semibold text-white"
                        : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Rows */}
          {filtered.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                No projects match that Category + Technology combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedTech("All");
                }}
                className="mt-4 rounded-full bg-lime px-5 py-2 text-xs font-bold text-lime-ink"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-subtle">
              {filtered.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-1 gap-2 px-2 py-4 transition-colors hover:bg-card/80 md:grid-cols-12 md:items-center md:gap-4 md:rounded-xl md:px-4"
                >
                  <div className="flex items-center justify-between md:col-span-1">
                    <span className="font-mono text-xs font-semibold text-lime-text">
                      {project.id}
                    </span>
                    <span className="font-mono text-xs text-ink-muted md:hidden">
                      {project.year}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <div className="font-sans text-base font-bold text-ink group-hover:text-lime-text">
                      {project.title}
                    </div>
                    <div className="text-xs text-ink-secondary">
                      {project.subtitle}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-ink-secondary md:col-span-3">
                    {project.category}
                  </div>

                  <div className="font-mono text-[11px] text-ink-muted md:col-span-2">
                    {project.techStack.slice(0, 2).join(" · ")}
                  </div>

                  <div className="hidden font-mono text-xs text-ink-secondary md:col-span-1 md:block">
                    {project.year}
                  </div>

                  <div className="hidden text-right font-mono text-sm text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-lime-text md:col-span-1 md:block">
                    ↗
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
