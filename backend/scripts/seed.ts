// Imports the projects currently hard-coded in the frontend (src/data/projects.ts)
// into the database. Existing ids are skipped, so it is safe to run again.
import { PROJECTS } from "../../src/data/projects.ts";
import { createPostgresRepository } from "../src/repository.ts";
import { projectInputSchema } from "../src/schema.ts";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (put it in backend/.env)");

const repo = createPostgresRepository(url);
let inserted = 0;
let skipped = 0;

try {
  for (const entry of PROJECTS) {
    if (await repo.get(entry.id)) {
      skipped++;
      continue;
    }
    const input = projectInputSchema.parse(entry);
    await repo.create({ ...input, id: entry.id });
    inserted++;
    console.log(`+ ${entry.id} ${entry.title}`);
  }
  console.log(`Done: ${inserted} inserted, ${skipped} already present.`);
} finally {
  await repo.close();
}
