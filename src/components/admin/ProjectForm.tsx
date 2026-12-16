"use client";

import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  SCHEMATIC_VARIANTS,
  type ProjectEntry,
} from "@/data/projects";
import type { ApiResult } from "./api";
import { Notice } from "./Notice";

const DOC_SECTIONS = ["overview", "technical", "process", "visuals", "results"] as const;

/** Starting point for a new project's long-form documentation. Delete any section you don't need. */
const DOC_TEMPLATE = {
  overview: { background: "", problem: "", objectives: [""] },
  technical: { architectureSummary: "", toolsAndFrameworks: [""], personalContribution: "" },
  process: { phases: [""], challenges: [""], solutions: [""], architectureDecisions: [""] },
  visuals: [
    {
      id: "main-diagram",
      kind: "architecture-diagram",
      title: "",
      caption: "",
      schematic: "agent-pipeline",
    },
  ],
  results: { outcome: "", learnings: [""], limitations: [""] },
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Drops empty strings from arrays so the template's "" placeholders don't fail validation. */
function pruneEmpty(value: unknown): unknown {
  if (Array.isArray(value)) return value.filter((v) => v !== "").map(pruneEmpty);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pruneEmpty(v)]));
  }
  return value;
}

function hasText(value: unknown): boolean {
  if (typeof value === "string") return value.trim() !== "";
  if (Array.isArray(value)) return value.some(hasText);
  if (value && typeof value === "object") return Object.values(value).some(hasText);
  return false;
}

/** Removes sections left blank (e.g. an untouched template) so they don't render as empty blocks. */
function dropBlankSections(docs: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(docs)) {
    if (key === "visuals" && Array.isArray(value)) {
      const items = value.filter((v) => hasText((v as { title?: unknown })?.title));
      if (items.length) out[key] = items;
    } else if (hasText(value)) {
      out[key] = value;
    }
  }
  return out;
}

interface ProjectFormProps {
  initial?: ProjectEntry;
  onSave: (payload: Record<string, unknown>) => Promise<ApiResult<unknown>>;
  onCancel: () => void;
}

export function ProjectForm({ initial, onSave, onCancel }: ProjectFormProps) {
  const [form, setForm] = useState({
    slug: initial?.slug ?? "",
    title: initial?.title ?? "",
    subtitle: initial?.subtitle ?? "",
    summary: initial?.summary ?? "",
    category: initial?.category ?? PROJECT_CATEGORIES[0],
    secondaryCategories: initial?.secondaryCategories ?? [],
    year: String(initial?.year ?? new Date().getFullYear()),
    status: initial?.status ?? PROJECT_STATUSES[0],
    schematicVariant: initial?.schematicVariant ?? SCHEMATIC_VARIANTS[0],
    featured: initial?.featured ?? false,
    featuredLayout: initial?.featuredLayout ?? "",
    techStack: (initial?.techStack ?? []).join(", "),
    isPlaceholderData: initial?.isPlaceholderData ?? false,
    placeholderNotice: initial?.placeholderNotice ?? "",
    github: initial?.links?.github ?? "",
    liveDemo: initial?.links?.liveDemo ?? "",
    documentation: initial?.links?.documentation ?? "",
    paper: initial?.links?.paper ?? "",
  });
  const [docs, setDocs] = useState(() => {
    if (!initial) return JSON.stringify(DOC_TEMPLATE, null, 2);
    const existing = Object.fromEntries(
      DOC_SECTIONS.filter((k) => initial[k] !== undefined).map((k) => [k, initial[k]])
    );
    return JSON.stringify(existing, null, 2);
  });
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFields({});

    let documentation: Record<string, unknown>;
    try {
      const parsed = docs.trim() ? JSON.parse(docs) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      documentation = dropBlankSections(pruneEmpty(parsed) as Record<string, unknown>);
    } catch {
      setFields({ documentation: "Not valid JSON — check commas and quotes." });
      return;
    }
    const unknownKeys = Object.keys(documentation).filter(
      (k) => !(DOC_SECTIONS as readonly string[]).includes(k)
    );
    if (unknownKeys.length) {
      setFields({ documentation: `Unknown section(s): ${unknownKeys.join(", ")}` });
      return;
    }

    const payload = {
      ...documentation,
      slug: form.slug,
      title: form.title,
      subtitle: form.subtitle,
      summary: form.summary,
      category: form.category,
      secondaryCategories: form.secondaryCategories,
      year: Number(form.year),
      status: form.status,
      schematicVariant: form.schematicVariant,
      featured: form.featured,
      featuredLayout: form.featuredLayout || undefined,
      techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
      isPlaceholderData: form.isPlaceholderData,
      placeholderNotice: form.placeholderNotice || undefined,
      links: {
        github: form.github,
        liveDemo: form.liveDemo,
        documentation: form.documentation,
        paper: form.paper,
      },
    };
    if (!Object.values(payload.links).some(Boolean)) delete (payload as { links?: unknown }).links;

    setSaving(true);
    const res = await onSave(payload);
    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      setFields(res.fields ?? {});
    }
  }

  const docErrors = Object.entries(fields).filter(([k]) =>
    DOC_SECTIONS.some((s) => k === s || k.startsWith(`${s}.`))
  );

  return (
    <form onSubmit={submit} className="space-y-6 rounded-3xl border border-strong bg-panel p-6 zine-panel-shadow sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-marker text-2xl tracking-wide text-ink">
          {initial ? `Edit ${initial.id}` : "New project"}
        </h2>
        <span className="font-mono text-[11px] text-ink-muted">
          {initial ? "ID is permanent" : "ID is assigned automatically"}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Title" error={fields.title}>
          <input
            required
            value={form.title}
            onChange={(e) => {
              set("title", e.target.value);
              if (!slugTouched) set("slug", slugify(e.target.value));
            }}
            className={inputClass}
          />
        </Field>
        <Field label="Slug (URL)" error={fields.slug} hint={`/projects/${form.slug || "…"}`}>
          <input
            required
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", e.target.value);
            }}
            className={inputClass}
          />
        </Field>
        <Field label="Subtitle" error={fields.subtitle} wide>
          <input value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} className={inputClass} />
        </Field>
        <Field label="Summary" error={fields.summary} wide>
          <textarea
            rows={3}
            value={form.summary}
            onChange={(e) => set("summary", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Category" error={fields.category}>
          <select
            value={form.category}
            onChange={(e) => set("category", e.target.value as typeof form.category)}
            className={inputClass}
          >
            {PROJECT_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Year" error={fields.year}>
          <input
            type="number"
            required
            value={form.year}
            onChange={(e) => set("year", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Status" error={fields.status}>
          <select
            value={form.status}
            onChange={(e) => set("status", e.target.value as typeof form.status)}
            className={inputClass}
          >
            {PROJECT_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Card illustration" error={fields.schematicVariant}>
          <select
            value={form.schematicVariant}
            onChange={(e) => set("schematicVariant", e.target.value as typeof form.schematicVariant)}
            className={inputClass}
          >
            {SCHEMATIC_VARIANTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Tech stack (comma separated)" error={fields.techStack} wide>
          <input
            value={form.techStack}
            onChange={(e) => set("techStack", e.target.value)}
            placeholder="TypeScript, Next.js, PostgreSQL"
            className={inputClass}
          />
        </Field>
      </div>

      <fieldset>
        <legend className={labelClass}>Secondary categories</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.filter((c) => c !== form.category).map((c) => {
            const checked = form.secondaryCategories.includes(c);
            return (
              <label
                key={c}
                className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] ${
                  checked ? "border-lime bg-lime text-lime-ink" : "border-subtle bg-card text-ink-secondary"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() =>
                    set(
                      "secondaryCategories",
                      checked
                        ? form.secondaryCategories.filter((x) => x !== c)
                        : [...form.secondaryCategories, c]
                    )
                  }
                />
                {c}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} />
          Featured on homepage
        </label>
        <Field label="Featured card size" error={fields.featuredLayout}>
          <select
            value={form.featuredLayout}
            onChange={(e) => set("featuredLayout", e.target.value as typeof form.featuredLayout)}
            disabled={!form.featured}
            className={inputClass}
          >
            <option value="">auto</option>
            <option value="lead">lead</option>
            <option value="wide">wide</option>
            <option value="compact">compact</option>
          </select>
        </Field>
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={form.isPlaceholderData}
            onChange={(e) => set("isPlaceholderData", e.target.checked)}
          />
          Mark as placeholder content
        </label>
        <Field label="Placeholder notice" error={fields.placeholderNotice}>
          <input
            value={form.placeholderNotice}
            onChange={(e) => set("placeholderNotice", e.target.value)}
            disabled={!form.isPlaceholderData}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {(["github", "liveDemo", "documentation", "paper"] as const).map((key) => (
          <Field key={key} label={`Link: ${key}`} error={fields[`links.${key}`]}>
            <input
              type="url"
              value={form[key]}
              onChange={(e) => set(key, e.target.value)}
              placeholder="https://"
              className={inputClass}
            />
          </Field>
        ))}
      </div>

      <Field
        label="Documentation sections (JSON)"
        error={fields.documentation}
        hint="overview, technical, process, visuals, results — remove any section you don't need. Empty list items are ignored."
        wide
      >
        <textarea
          rows={18}
          spellCheck={false}
          value={docs}
          onChange={(e) => setDocs(e.target.value)}
          className={`${inputClass} font-mono text-xs leading-relaxed`}
        />
      </Field>
      {docErrors.length > 0 && (
        <ul className="list-inside list-disc text-sm text-red-500">
          {docErrors.map(([k, v]) => (
            <li key={k}>
              <code>{k}</code>: {v}
            </li>
          ))}
        </ul>
      )}

      {error && <Notice tone="error">{error}</Notice>}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[42px] items-center rounded-full bg-lime px-6 text-sm font-bold text-lime-ink disabled:opacity-60"
        >
          {saving ? "Saving…" : initial ? "Save changes" : "Create project"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex min-h-[42px] items-center rounded-full border border-subtle px-6 text-sm text-ink-secondary hover:text-ink"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

const labelClass = "font-mono text-[11px] uppercase tracking-widest text-ink-muted";
const inputClass =
  "mt-1.5 w-full rounded-xl border border-subtle bg-card px-3.5 py-2.5 text-sm text-ink outline-none focus:border-lime disabled:opacity-50";

function Field({
  label,
  error,
  hint,
  wide,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className={labelClass}>{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-ink-muted">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
