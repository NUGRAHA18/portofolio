"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  PROJECT_CATEGORIES,
  type ProjectEntry,
} from "@/data/projects";
import { ProjectSchematic } from "./ProjectSchematic";

interface ArchiveExplorerProps {
  projects: ProjectEntry[];
  years: number[];
  technologies: string[];
}

export function ArchiveExplorer({
  projects,
  years,
  technologies,
}: ArchiveExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") ?? "All"
  );
  const [selectedYear, setSelectedYear] = useState(
    searchParams.get("year") ?? "All"
  );
  const [selectedTech, setSelectedTech] = useState(
    searchParams.get("tech") ?? "All"
  );
  const [viewMode, setViewMode] = useState<"ledger" | "grid">(
    searchParams.get("view") === "grid" ? "grid" : "ledger"
  );

  function syncUrl(next: {
    q?: string;
    category?: string;
    year?: string;
    tech?: string;
    view?: "ledger" | "grid";
  }) {
    const params = new URLSearchParams();
    const qVal = next.q ?? query;
    const catVal = next.category ?? selectedCategory;
    const yearVal = next.year ?? selectedYear;
    const techVal = next.tech ?? selectedTech;
    const viewVal = next.view ?? viewMode;

    if (qVal.trim()) params.set("q", qVal.trim());
    if (catVal !== "All") params.set("category", catVal);
    if (yearVal !== "All") params.set("year", yearVal);
    if (techVal !== "All") params.set("tech", techVal);
    if (viewVal === "grid") params.set("view", "grid");

    const qs = params.toString();
    router.replace(qs ? `/archive?${qs}` : "/archive", { scroll: false });
  }

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory ||
        project.secondaryCategories?.includes(
          selectedCategory as ProjectEntry["category"]
        );

      const matchesYear =
        selectedYear === "All" || String(project.year) === selectedYear;

      const matchesTech =
        selectedTech === "All" || project.techStack.includes(selectedTech);

      const matchesQuery =
        !normalizedQuery ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.subtitle.toLowerCase().includes(normalizedQuery) ||
        project.summary.toLowerCase().includes(normalizedQuery) ||
        project.id.toLowerCase().includes(normalizedQuery) ||
        project.techStack.some((t) =>
          t.toLowerCase().includes(normalizedQuery)
        );

      return matchesCategory && matchesYear && matchesTech && matchesQuery;
    });
  }, [projects, query, selectedCategory, selectedYear, selectedTech]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedYear !== "All" ||
    selectedTech !== "All";

  function resetAllFilters() {
    setQuery("");
    setSelectedCategory("All");
    setSelectedYear("All");
    setSelectedTech("All");
    syncUrl({ q: "", category: "All", year: "All", tech: "All" });
  }

  return (
    <div className="space-y-8">
      {/* Control Matrix */}
      <div className="overflow-hidden rounded-3xl border border-strong bg-panel zine-panel-shadow">
        {/* Top Row: Search + View Switcher */}
        <div className="grid grid-cols-1 divide-y divide-subtle border-b border-subtle md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex items-center px-5 py-2.5 md:col-span-8">
            <label htmlFor="archive-search" className="sr-only">
              Search projects
            </label>
            <span className="mr-3 font-mono text-xs font-semibold uppercase tracking-wider text-lime-text">
              FIND //
            </span>
            <input
              id="archive-search"
              type="search"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                setQuery(val);
                syncUrl({ q: val });
              }}
              placeholder="Search by project name, ID, technology, or keyword..."
              className="min-h-[42px] w-full bg-transparent font-sans text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between px-5 py-2.5 md:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {String(filteredProjects.length).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")} Shown
            </span>
            <div className="flex overflow-hidden rounded-full border border-subtle bg-card p-0.5">
              <button
                type="button"
                onClick={() => {
                  setViewMode("ledger");
                  syncUrl({ view: "ledger" });
                }}
                aria-pressed={viewMode === "ledger"}
                className={`min-h-[32px] rounded-full px-3.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  viewMode === "ledger"
                    ? "bg-lime font-semibold text-lime-ink"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                Ledger
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("grid");
                  syncUrl({ view: "grid" });
                }}
                aria-pressed={viewMode === "grid"}
                className={`min-h-[32px] rounded-full px-3.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  viewMode === "grid"
                    ? "bg-lime font-semibold text-lime-ink"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="border-b border-subtle px-5 py-4">
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            Filter by Category
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                syncUrl({ category: "All" });
              }}
              className={`min-h-[34px] rounded-full border px-3.5 py-1 font-mono text-[11px] transition-colors ${
                selectedCategory === "All"
                  ? "border-lime bg-lime font-semibold text-lime-ink"
                  : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
              }`}
            >
              All Categories
            </button>
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  syncUrl({ category });
                }}
                className={`min-h-[34px] rounded-full border px-3.5 py-1 font-mono text-[11px] transition-colors ${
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

        {/* Year & Technology Filter Row */}
        <div className="grid grid-cols-1 divide-y divide-subtle md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="px-5 py-4 md:col-span-6">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Filter by Year
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedYear("All");
                  syncUrl({ year: "All" });
                }}
                className={`min-h-[34px] rounded-full border px-3.5 py-1 font-mono text-[11px] transition-colors ${
                  selectedYear === "All"
                    ? "border-purple bg-purple font-semibold text-white"
                    : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
                }`}
              >
                All Years
              </button>
              {years.map((yr) => {
                const yrStr = String(yr);
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setSelectedYear(yrStr);
                      syncUrl({ year: yrStr });
                    }}
                    className={`min-h-[34px] rounded-full border px-3.5 py-1 font-mono text-[11px] transition-colors ${
                      selectedYear === yrStr
                        ? "border-purple bg-purple font-semibold text-white"
                        : "border-subtle bg-card text-ink-secondary hover:border-strong hover:text-ink"
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-end md:col-span-6">
            <div className="w-full sm:max-w-xs">
              <label
                htmlFor="tech-filter"
                className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-ink-muted"
              >
                Filter by Technology
              </label>
              <select
                id="tech-filter"
                value={selectedTech}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedTech(val);
                  syncUrl({ tech: val });
                }}
                className="min-h-[38px] w-full rounded-xl border border-subtle bg-card px-3 py-1.5 font-mono text-xs text-ink focus:border-lime focus:outline-none"
              >
                <option value="All">All Technologies ({technologies.length})</option>
                {technologies.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="min-h-[38px] shrink-0 rounded-full border border-purple px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-purple transition-colors hover:bg-purple hover:text-white"
              >
                Reset All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Output */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-subtle bg-panel px-6 py-16 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            No archived specimens match the current query.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-lime px-6 py-2 text-xs font-bold uppercase tracking-wider text-lime-ink"
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === "ledger" ? (
        <div className="divide-y divide-subtle overflow-hidden rounded-3xl border border-subtle bg-panel">
          <div className="hidden grid-cols-12 gap-4 border-b border-subtle bg-card px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-ink-muted lg:grid">
            <div className="col-span-1">ID</div>
            <div className="col-span-4">Project &amp; Abstract</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-3">Stack</div>
            <div className="col-span-1">Year</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group grid grid-cols-1 gap-3 px-6 py-5 transition-colors hover:bg-card/70 lg:grid-cols-12 lg:items-start lg:gap-4"
            >
              <div className="flex items-center justify-between lg:col-span-1">
                <span className="font-mono text-xs font-semibold text-lime-text">
                  {project.id}
                </span>
                <span className="font-mono text-xs text-ink-muted lg:hidden">
                  {project.year} · {project.status}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h2 className="font-sans text-lg font-bold tracking-tight text-ink group-hover:text-lime-text">
                  {project.title}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {project.subtitle}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>
              </div>

              <div className="font-mono text-xs text-ink-secondary lg:col-span-2">
                {project.category}
              </div>

              <div className="flex flex-wrap gap-1.5 lg:col-span-3">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-subtle bg-card px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="hidden font-mono text-xs text-ink lg:col-span-1 lg:block">
                {project.year}
              </div>

              <div className="hidden text-right font-mono text-[11px] text-ink-muted lg:col-span-1 lg:block">
                <span className="block">{project.status}</span>
                <span className="mt-1 inline-block text-lime-text group-hover:translate-x-0.5">
                  Open ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-subtle bg-panel transition-all duration-200 hover:-translate-y-1 hover:border-lime"
            >
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block border-b border-subtle bg-card/50 p-4"
                >
                  <ProjectSchematic variant={project.schematicVariant} />
                </Link>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    <span>
                      <span className="font-semibold text-lime-text">
                        {project.id}
                      </span>{" "}
                      / {project.category}
                    </span>
                    <span>
                      {project.year} · {project.status}
                    </span>
                  </div>
                  <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-ink">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group-hover:text-lime-text"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle px-5 py-4 sm:px-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-subtle bg-card px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-lime-text hover:underline"
                >
                  <span>Dossier</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
