import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { PROJECTS_TAG } from "@/lib/projects";

/**
 * Called by the API (backend/) after every create/update/delete so the site
 * shows the change on the next visit instead of waiting for the hourly refresh.
 *
 * POST /api/revalidate   Authorization: Bearer <REVALIDATE_SECRET>
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: "REVALIDATE_SECRET is not configured" }, { status: 500 });
  }

  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = Buffer.from(token);
  const b = Buffer.from(secret);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // expire: 0 → the next visitor gets fresh data rather than one more stale view.
  revalidateTag(PROJECTS_TAG, { expire: 0 });
  return Response.json({ revalidated: true, now: Date.now() });
}
