import { PROJECTS, type ProjectEntry } from "@/data/projects";

/** Cache tag shared by every project fetch; /api/revalidate invalidates it. */
export const PROJECTS_TAG = "projects";

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

function sortProjects(projects: ProjectEntry[]): ProjectEntry[] {
  return [...projects].sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
}

/**
 * All projects, newest first.
 *
 * - No NEXT_PUBLIC_API_URL: uses the bundled entries in src/data/projects.ts (local dev without the API).
 * - API unreachable during `next build` (e.g. Render still waking up): falls back to the bundled
 *   entries so the deploy does not fail; the cache refreshes from the API later.
 * - API unreachable at runtime: throws, so Next keeps serving the last good cached page
 *   instead of replacing it with stale bundled data.
 */
export async function getAllProjects(): Promise<ProjectEntry[]> {
  if (!API_URL) return sortProjects(PROJECTS);

  try {
    const res = await fetch(`${API_URL}/projects`, {
      next: { revalidate: 3600, tags: [PROJECTS_TAG] },
    });
    if (!res.ok) throw new Error(`GET /projects responded ${res.status}`);
    const body = (await res.json()) as { data: ProjectEntry[] };
    return sortProjects(body.data);
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      console.warn(
        `[projects] API unreachable during build, using bundled data: ${
          error instanceof Error ? error.message : error
        }`
      );
      return sortProjects(PROJECTS);
    }
    throw error;
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectEntry | undefined> {
  return (await getAllProjects()).find((p) => p.slug === slug);
}

export function getAdjacentProjects(
  ordered: ProjectEntry[],
  slug: string
): { prev: ProjectEntry | null; next: ProjectEntry | null } {
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ordered[idx - 1] : ordered[ordered.length - 1],
    next: idx < ordered.length - 1 ? ordered[idx + 1] : ordered[0],
  };
}

export function getAllYears(projects: ProjectEntry[]): number[] {
  return Array.from(new Set(projects.map((p) => p.year))).sort((a, b) => b - a);
}

export function getAllTechnologies(projects: ProjectEntry[]): string[] {
  return Array.from(new Set(projects.flatMap((p) => p.techStack))).sort((a, b) =>
    a.localeCompare(b)
  );
}
