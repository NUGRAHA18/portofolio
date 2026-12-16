import postgres from "postgres";
import type { Project } from "./schema.js";

/** Storage contract used by the HTTP layer (lets tests swap in an in-memory store). */
export interface ProjectRepository {
  list(): Promise<Project[]>;
  get(id: string): Promise<Project | null>;
  /** Next free display code, e.g. PRJ-07. */
  nextId(): Promise<string>;
  create(project: Project): Promise<Project>;
  /** Returns null when the id does not exist. */
  update(id: string, project: Project): Promise<Project | null>;
  remove(id: string): Promise<boolean>;
  ping(): Promise<void>;
}

/** Thrown when a slug or id is already taken. */
export class ConflictError extends Error {}

type Row = Record<string, unknown>;

const JSON_SECTIONS = ["overview", "technical", "process", "visuals", "results", "links"] as const;

function toProject(row: Row): Project {
  const project: Record<string, unknown> = {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    summary: row.summary,
    category: row.category,
    secondaryCategories: row.secondary_categories,
    year: row.year,
    status: row.status,
    featured: row.featured,
    featuredLayout: row.featured_layout,
    techStack: row.tech_stack,
    schematicVariant: row.schematic_variant,
    isPlaceholderData: row.is_placeholder_data,
    placeholderNotice: row.placeholder_notice,
  };
  for (const key of JSON_SECTIONS) project[key] = row[key];
  // The frontend treats missing sections as "omit"; drop nulls instead of sending them.
  for (const key of Object.keys(project)) {
    if (project[key] === null || project[key] === undefined) delete project[key];
  }
  return project as Project;
}

const SELECT_COLUMNS = `id, slug, title, subtitle, summary, category, secondary_categories, year,
  status, featured, featured_layout, tech_stack, schematic_variant, is_placeholder_data,
  placeholder_notice, overview, technical, process, visuals, results, links`;

export function createPostgresRepository(databaseUrl: string) {
  const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(databaseUrl);
  const sql = postgres(databaseUrl, {
    ssl: isLocal ? false : "require",
    max: 5,
    idle_timeout: 30,
    connect_timeout: 15,
    query_timeout: 20,
  });

  const columns = () => sql.unsafe(SELECT_COLUMNS);
  // Pass objects as-is: postgres.js serializes jsonb parameters itself
  // (stringifying first would store a JSON *string* instead of an object).
  const jsonOrNull = (value: unknown) =>
    value === undefined ? null : sql.json(value as postgres.JSONValue);

  function values(p: Project) {
    return {
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle,
      summary: p.summary,
      category: p.category,
      secondaryCategories: p.secondaryCategories,
      year: p.year,
      status: p.status,
      featured: p.featured,
      featuredLayout: p.featuredLayout ?? null,
      techStack: p.techStack,
      schematicVariant: p.schematicVariant,
      isPlaceholderData: p.isPlaceholderData,
      placeholderNotice: p.placeholderNotice || null,
      overview: jsonOrNull(p.overview),
      technical: jsonOrNull(p.technical),
      process: jsonOrNull(p.process),
      visuals: jsonOrNull(p.visuals),
      results: jsonOrNull(p.results),
      links: jsonOrNull(p.links),
    };
  }

  function rethrowUnique(err: unknown): never {
    if (err && typeof err === "object" && "code" in err && err.code === "23505") {
      const detail = "detail" in err ? String(err.detail) : "";
      throw new ConflictError(
        detail.includes("(slug)") ? "Slug is already used by another project" : "Project id already exists"
      );
    }
    throw err;
  }

  const repo: ProjectRepository & { close(): Promise<void> } = {
    async list() {
      const rows = await sql<Row[]>`select ${columns()} from public.projects order by year desc, id asc`;
      return rows.map(toProject);
    },

    async get(id) {
      const [row] = await sql<Row[]>`select ${columns()} from public.projects where id = ${id}`;
      return row ? toProject(row) : null;
    },

    async nextId() {
      const [row] = await sql<{ n: number }[]>`
        select coalesce(max(substring(id from 5)::int), 0) + 1 as n from public.projects`;
      return `PRJ-${String(row.n).padStart(2, "0")}`;
    },

    async create(p) {
      const v = values(p);
      try {
        const [row] = await sql<Row[]>`
          insert into public.projects (
            id, slug, title, subtitle, summary, category, secondary_categories, year, status,
            featured, featured_layout, tech_stack, schematic_variant, is_placeholder_data,
            placeholder_notice, overview, technical, process, visuals, results, links
          ) values (
            ${p.id}, ${v.slug}, ${v.title}, ${v.subtitle}, ${v.summary}, ${v.category},
            ${v.secondaryCategories}, ${v.year}, ${v.status}, ${v.featured}, ${v.featuredLayout},
            ${v.techStack}, ${v.schematicVariant}, ${v.isPlaceholderData}, ${v.placeholderNotice},
            ${v.overview}::jsonb, ${v.technical}::jsonb, ${v.process}::jsonb,
            ${v.visuals}::jsonb, ${v.results}::jsonb, ${v.links}::jsonb
          )
          returning ${columns()}`;
        return toProject(row);
      } catch (err) {
        rethrowUnique(err);
      }
    },

    async update(id, p) {
      const v = values(p);
      try {
        const [row] = await sql<Row[]>`
          update public.projects set
            slug = ${v.slug}, title = ${v.title}, subtitle = ${v.subtitle}, summary = ${v.summary},
            category = ${v.category}, secondary_categories = ${v.secondaryCategories},
            year = ${v.year}, status = ${v.status}, featured = ${v.featured},
            featured_layout = ${v.featuredLayout}, tech_stack = ${v.techStack},
            schematic_variant = ${v.schematicVariant}, is_placeholder_data = ${v.isPlaceholderData},
            placeholder_notice = ${v.placeholderNotice},
            overview = ${v.overview}::jsonb, technical = ${v.technical}::jsonb,
            process = ${v.process}::jsonb, visuals = ${v.visuals}::jsonb,
            results = ${v.results}::jsonb, links = ${v.links}::jsonb
          where id = ${id}
          returning ${columns()}`;
        return row ? toProject(row) : null;
      } catch (err) {
        rethrowUnique(err);
      }
    },

    async remove(id) {
      const rows = await sql`delete from public.projects where id = ${id} returning id`;
      return rows.length > 0;
    },

    async ping() {
      await sql`select 1`;
    },

    close: () => sql.end({ timeout: 5 }),
  };

  return repo;
}
