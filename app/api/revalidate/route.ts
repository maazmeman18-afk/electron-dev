import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CONTENT_TAGS, type ContentTag } from "@/lib/cms";

/**
 * Called by the Electron OS backend (Laravel job RevalidateWebsite) when
 * content is published or edited:
 *
 *   POST /api/revalidate
 *   Authorization: Bearer {REVALIDATE_SECRET}
 *   {"tag": "projects"}
 *
 * The tag's cache entries expire at once, so the next visit reads the API.
 * REVALIDATE_SECRET must match WEBSITE_REVALIDATE_SECRET in the backend.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: "Revalidation is not configured." }, { status: 503 });
  }

  const given = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1] ?? "";
  if (!safeEqual(given, secret)) {
    return Response.json({ message: "Unauthorized." }, { status: 401 });
  }

  let tag: unknown;
  try {
    ({ tag } = (await request.json()) as { tag?: unknown });
  } catch {
    return Response.json({ message: "Send JSON: {\"tag\": \"projects\"}." }, { status: 400 });
  }

  if (typeof tag !== "string" || !CONTENT_TAGS.includes(tag as ContentTag)) {
    return Response.json({ message: `Unknown tag. Use one of: ${CONTENT_TAGS.join(", ")}.` }, { status: 422 });
  }

  // From a webhook, `updateTag` isn't available: expire now instead of
  // serving stale content once (docs: revalidateTag, "Route Handler").
  revalidateTag(tag, { expire: 0 });

  return Response.json({ revalidated: true, tag, now: Date.now() });
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
