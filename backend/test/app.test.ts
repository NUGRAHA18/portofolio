import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { createApp } from "../src/app.ts";
import { ConflictError, type ProjectRepository } from "../src/repository.ts";
import type { Project } from "../src/schema.ts";

const KEY = "test-admin-key-0123456789abcdef";
const ORIGIN = "https://example.com";

function memoryRepo(): ProjectRepository {
  const rows = new Map<string, Project>();
  const slugTaken = (slug: string, exceptId?: string) =>
    [...rows.values()].some((p) => p.slug === slug && p.id !== exceptId);
  return {
    async list() {
      return [...rows.values()].sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
    },
    async get(id) {
      return rows.get(id) ?? null;
    },
    async nextId() {
      const max = Math.max(0, ...[...rows.keys()].map((id) => Number(id.slice(4))));
      return `PRJ-${String(max + 1).padStart(2, "0")}`;
    },
    async create(p) {
      if (rows.has(p.id)) throw new ConflictError("Project id already exists");
      if (slugTaken(p.slug)) throw new ConflictError("Slug is already used by another project");
      rows.set(p.id, p);
      return p;
    },
    async update(id, p) {
      if (!rows.has(id)) return null;
      if (slugTaken(p.slug, id)) throw new ConflictError("Slug is already used by another project");
      rows.set(id, p);
      return p;
    },
    async remove(id) {
      return rows.delete(id);
    },
    async ping() {},
  };
}

const sample = {
  slug: "new-project",
  title: "New Project",
  subtitle: "Sub",
  summary: "Summary",
  category: "Web Development",
  year: 2026,
  status: "Completed",
  schematicVariant: "proxy-gateway",
  techStack: ["Next.js", " Hono "],
  links: { github: "https://github.com/me/new-project", liveDemo: "" },
};

describe("portfolio api", () => {
  let app: ReturnType<typeof createApp>;
  let changes: number;

  beforeEach(() => {
    changes = 0;
    app = createApp({
      repo: memoryRepo(),
      adminApiKey: KEY,
      corsOrigins: [ORIGIN],
      onChange: async () => {
        changes++;
      },
      log: false,
    });
  });

  const auth = { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
  const post = (body: unknown) =>
    app.request("/projects", { method: "POST", headers: auth, body: JSON.stringify(body) });

  it("lists projects publicly", async () => {
    const res = await app.request("/projects");
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { data: [] });
  });

  it("rejects writes without a valid token", async () => {
    const none = await app.request("/projects", { method: "POST", body: "{}" });
    assert.equal(none.status, 401);
    const wrong = await app.request("/projects", {
      method: "POST",
      headers: { Authorization: "Bearer nope" },
      body: "{}",
    });
    assert.equal(wrong.status, 401);
    assert.equal(changes, 0);
  });

  it("checks the admin token", async () => {
    assert.equal((await app.request("/auth/check", { headers: auth })).status, 204);
    assert.equal((await app.request("/auth/check")).status, 401);
  });

  it("creates a project with defaults and an auto id", async () => {
    const res = await post(sample);
    assert.equal(res.status, 201);
    const { data } = await res.json();
    assert.equal(data.id, "PRJ-01");
    assert.deepEqual(data.techStack, ["Next.js", "Hono"]);
    assert.equal(data.featured, false);
    assert.deepEqual(data.links, { github: "https://github.com/me/new-project" });
    assert.equal(changes, 1);

    const second = await (await post({ ...sample, slug: "other" })).json();
    assert.equal(second.data.id, "PRJ-02");
  });

  it("returns field errors for invalid input", async () => {
    const res = await post({ ...sample, slug: "Bad Slug", year: "2026", category: "Cooking" });
    assert.equal(res.status, 422);
    const body = await res.json();
    assert.ok(body.fields.slug);
    assert.ok(body.fields.year);
    assert.ok(body.fields.category);
  });

  it("rejects malformed JSON", async () => {
    const res = await app.request("/projects", { method: "POST", headers: auth, body: "{oops" });
    assert.equal(res.status, 400);
  });

  it("returns 409 for a duplicate slug", async () => {
    await post(sample);
    const res = await post(sample);
    assert.equal(res.status, 409);
  });

  it("updates, reads and deletes a project", async () => {
    await post(sample);

    const put = await app.request("/projects/PRJ-01", {
      method: "PUT",
      headers: auth,
      body: JSON.stringify({ ...sample, id: "PRJ-99", title: "Renamed" }),
    });
    assert.equal(put.status, 200);
    const updated = (await put.json()).data;
    assert.equal(updated.title, "Renamed");
    assert.equal(updated.id, "PRJ-01", "id in the URL wins");

    const got = await app.request("/projects/PRJ-01");
    assert.equal((await got.json()).data.title, "Renamed");

    const del = await app.request("/projects/PRJ-01", { method: "DELETE", headers: auth });
    assert.equal(del.status, 204);
    assert.equal((await app.request("/projects/PRJ-01")).status, 404);
    assert.equal(changes, 3);
  });

  it("returns 404 when updating or deleting a missing project", async () => {
    const put = await app.request("/projects/PRJ-42", {
      method: "PUT",
      headers: auth,
      body: JSON.stringify(sample),
    });
    assert.equal(put.status, 404);
    const del = await app.request("/projects/PRJ-42", { method: "DELETE", headers: auth });
    assert.equal(del.status, 404);
  });

  it("allows the configured origin only", async () => {
    const ok = await app.request("/projects", {
      method: "OPTIONS",
      headers: { Origin: ORIGIN, "Access-Control-Request-Method": "POST" },
    });
    assert.equal(ok.headers.get("access-control-allow-origin"), ORIGIN);

    const evil = await app.request("/projects", { headers: { Origin: "https://evil.test" } });
    assert.equal(evil.headers.get("access-control-allow-origin"), null);
  });

  it("still succeeds when the frontend refresh fails", async () => {
    const failing = createApp({
      repo: memoryRepo(),
      adminApiKey: KEY,
      corsOrigins: [ORIGIN],
      onChange: async () => {
        throw new Error("frontend down");
      },
      log: false,
    });
    const res = await failing.request("/projects", {
      method: "POST",
      headers: auth,
      body: JSON.stringify(sample),
    });
    assert.equal(res.status, 201);
  });
});
