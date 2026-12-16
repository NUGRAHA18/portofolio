import { z } from "zod";

// Keep these lists in sync with src/data/projects.ts in the frontend.
export const PROJECT_CATEGORIES = [
  "Artificial Intelligence",
  "Software Engineering",
  "Web Development",
  "Backend Engineering",
  "Internet of Things",
  "Research & Experiment",
  "Academic Projects",
] as const;

export const PROJECT_STATUSES = [
  "Active Prototype",
  "Completed",
  "Coursework Archive",
  "In Research",
] as const;

export const SCHEMATIC_VARIANTS = [
  "agent-pipeline",
  "knowledge-graph",
  "iot-telemetry",
  "analytics-matrix",
  "proxy-gateway",
  "pathfinding-grid",
] as const;

export const FEATURED_LAYOUTS = ["lead", "wide", "compact"] as const;

export const VISUAL_KINDS = [
  "architecture-diagram",
  "flowchart",
  "screenshot-placeholder",
  "experiment-note",
] as const;

const text = z.string().trim();
const requiredText = text.min(1, "Required");
const textList = z.array(requiredText).default([]);
// Empty strings from forms are treated as "not set".
const optionalUrl = z
  .union([z.url({ protocol: /^https?$/ }), z.literal("")])
  .optional()
  .transform((v) => v || undefined);

const category = z.enum(PROJECT_CATEGORIES);

export const projectInputSchema = z.object({
  // Optional on create: the API assigns the next PRJ-NN code.
  id: z
    .string()
    .regex(/^PRJ-\d{2,}$/, "Must look like PRJ-07")
    .optional(),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes"),
  title: requiredText.max(120),
  subtitle: text.max(200).default(""),
  summary: text.max(1000).default(""),
  category,
  secondaryCategories: z.array(category).default([]),
  year: z.int().min(1990).max(2100),
  status: z.enum(PROJECT_STATUSES),
  featured: z.boolean().default(false),
  featuredLayout: z.enum(FEATURED_LAYOUTS).optional(),
  techStack: textList,
  schematicVariant: z.enum(SCHEMATIC_VARIANTS),
  isPlaceholderData: z.boolean().default(false),
  placeholderNotice: text.optional(),
  overview: z
    .object({
      background: text,
      problem: text,
      objectives: textList,
    })
    .optional(),
  technical: z
    .object({
      architectureSummary: text,
      toolsAndFrameworks: textList,
      personalContribution: text,
    })
    .optional(),
  process: z
    .object({
      phases: textList,
      challenges: textList,
      solutions: textList,
      architectureDecisions: textList,
    })
    .optional(),
  visuals: z
    .array(
      z.object({
        id: requiredText,
        kind: z.enum(VISUAL_KINDS),
        title: requiredText,
        caption: text,
        schematic: z.enum(SCHEMATIC_VARIANTS).optional(),
        isPlaceholder: z.boolean().optional(),
      })
    )
    .optional(),
  results: z
    .object({
      outcome: text,
      learnings: textList,
      limitations: textList,
    })
    .optional(),
  links: z
    .object({
      github: optionalUrl,
      liveDemo: optionalUrl,
      documentation: optionalUrl,
      paper: optionalUrl,
    })
    .optional(),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
export type Project = ProjectInput & { id: string };

/** Turns zod issues into a flat `{ "overview.problem": "Required" }` map for the client. */
export function formatIssues(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    out[key] ??= issue.message;
  }
  return out;
}
