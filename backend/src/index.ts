import { serve } from "@hono/node-server";
import { createApp } from "./app.js";
import { createPostgresRepository } from "./repository.js";

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value;
}

const databaseUrl = requireEnv("DATABASE_URL");
const adminApiKey = requireEnv("ADMIN_API_KEY");
if (adminApiKey.length < 24) {
  console.error("ADMIN_API_KEY must be at least 24 characters long.");
  process.exit(1);
}

const corsOrigins = (process.env.CORS_ORIGINS ?? "http://localhost:3000")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

const revalidateUrl = process.env.FRONTEND_REVALIDATE_URL?.trim();
const revalidateSecret = process.env.REVALIDATE_SECRET?.trim();

const repo = createPostgresRepository(databaseUrl);

const app = createApp({
  repo,
  adminApiKey,
  corsOrigins,
  onChange:
    revalidateUrl && revalidateSecret
      ? async () => {
          const res = await fetch(revalidateUrl, {
            method: "POST",
            headers: { Authorization: `Bearer ${revalidateSecret}` },
            signal: AbortSignal.timeout(8000),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        }
      : undefined,
});

const port = Number(process.env.PORT) || 8080;
const server = serve({ fetch: app.fetch, port, hostname: "0.0.0.0" }, (info) => {
  console.log(`portfolio-api listening on :${info.port}`);
  if (!revalidateUrl) console.warn("FRONTEND_REVALIDATE_URL not set — the site will refresh on its own schedule.");
});

async function shutdown() {
  server.close();
  await repo.close();
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
