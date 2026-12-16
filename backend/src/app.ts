import { Hono, type Context } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { bodyLimit } from "hono/body-limit";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import { logger } from "hono/logger";
import { ConflictError, type ProjectRepository } from "./repository.js";
import { formatIssues, projectInputSchema } from "./schema.js";

export interface AppOptions {
  repo: ProjectRepository;
  adminApiKey: string;
  /** Allowed browser origins for the admin panel, e.g. https://example.com */
  corsOrigins: string[];
  /** Called after every successful write (used to refresh the frontend cache). */
  onChange?: () => Promise<void>;
  log?: boolean;
}

const ID_PATTERN = /^PRJ-\d{2,}$/;

export function createApp({ repo, adminApiKey, corsOrigins, onChange, log = true }: AppOptions) {
  const app = new Hono();

  if (log) app.use(logger());
  app.use(
    "*",
    cors({
      origin: corsOrigins,
      allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowHeaders: ["Authorization", "Content-Type"],
      maxAge: 600,
    })
  );

  const requireAdmin = bearerAuth({ token: adminApiKey });

  async function readProject(c: Context) {
    const body = await c.req.json().catch(() => {
      throw new HTTPException(400, { message: "Body must be valid JSON" });
    });
    const parsed = projectInputSchema.safeParse(body);
    if (!parsed.success) {
      throw new HTTPException(422, {
        res: c.json({ error: "Validation failed", fields: formatIssues(parsed.error) }, 422),
      });
    }
    return parsed.data;
  }

  async function changed() {
    if (!onChange) return;
    try {
      await onChange();
    } catch (err) {
      console.warn("[revalidate] frontend refresh failed:", err instanceof Error ? err.message : err);
    }
  }

  // ---- Public ---------------------------------------------------------------

  app.get("/", (c) => c.json({ name: "portfolio-api", docs: "/health, /projects" }));

  app.get("/health", async (c) => {
    try {
      await repo.ping();
      return c.json({ ok: true, db: "up" });
    } catch {
      return c.json({ ok: false, db: "down" }, 503);
    }
  });

  app.get("/projects", async (c) => {
    c.header("Cache-Control", "public, max-age=0, s-maxage=60");
    return c.json({ data: await repo.list() });
  });

  app.get("/projects/:id", async (c) => {
    const project = await repo.get(c.req.param("id"));
    if (!project) return c.json({ error: "Project not found" }, 404);
    return c.json({ data: project });
  });

  // ---- Admin (Authorization: Bearer <ADMIN_API_KEY>) ------------------------

  app.get("/auth/check", requireAdmin, (c) => c.body(null, 204));

  app.post("/projects", requireAdmin, bodyLimit({ maxSize: 256 * 1024 }), async (c) => {
    const input = await readProject(c);
    const id = input.id ?? (await repo.nextId());
    const created = await repo.create({ ...input, id });
    await changed();
    return c.json({ data: created }, 201);
  });

  app.put("/projects/:id", requireAdmin, bodyLimit({ maxSize: 256 * 1024 }), async (c) => {
    const id = c.req.param("id");
    if (!ID_PATTERN.test(id)) return c.json({ error: "Project not found" }, 404);
    // The id in the URL is authoritative; ids are permanent display codes.
    const input = await readProject(c);
    const updated = await repo.update(id, { ...input, id });
    if (!updated) return c.json({ error: "Project not found" }, 404);
    await changed();
    return c.json({ data: updated });
  });

  app.delete("/projects/:id", requireAdmin, async (c) => {
    const removed = await repo.remove(c.req.param("id"));
    if (!removed) return c.json({ error: "Project not found" }, 404);
    await changed();
    return c.body(null, 204);
  });

  // ---- Errors ---------------------------------------------------------------

  app.notFound((c) => c.json({ error: "Not found" }, 404));

  app.onError((err, c) => {
    if (err instanceof HTTPException) {
      if (err.res) return err.res;
      return c.json({ error: err.message || "Request failed" }, err.status);
    }
    if (err instanceof ConflictError) {
      return c.json({ error: err.message }, 409);
    }
    console.error(err);
    return c.json({ error: "Internal server error" }, 500);
  });

  return app;
}
