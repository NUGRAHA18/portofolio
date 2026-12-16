// Applies db/schema.sql to DATABASE_URL. Idempotent.
import { readFile } from "node:fs/promises";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (put it in backend/.env)");

const sql = postgres(url, { ssl: /@(localhost|127\.0\.0\.1)[:/]/.test(url) ? false : "require", max: 1, onnotice: false });
const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");

try {
  await sql.unsafe(schema).simple();
  console.log("Schema applied.");
} finally {
  await sql.end();
}
