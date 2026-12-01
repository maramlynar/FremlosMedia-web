import { NextRequest, NextResponse } from "next/server";

// Consent log: proof of what a visitor chose on the cookie bar and when.
// It stores a random ID, the choice, the bar version and language and the
// time. No name, e-mail, IP address or browser details.
//
// The texts shown to visitors belong to a version (CONSENT_VERSION), and
// their wording is kept in the Git history.

// Consent lasts 1 year. The record is kept for 3 more, in case of a dispute.
const KEEP_SECONDS = 4 * 365.25 * 24 * 60 * 60;

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 20;
let rateWindowStart = 0;
const requestsByIp = new Map<string, number>();

function tooMany(ip: string) {
  const now = Date.now();
  if (now - rateWindowStart > RATE_WINDOW_MS) {
    rateWindowStart = now;
    requestsByIp.clear();
  }
  const count = (requestsByIp.get(ip) ?? 0) + 1;
  requestsByIp.set(ip, count);
  return count > RATE_MAX;
}

function sameOrigin(request: NextRequest) {
  try {
    return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ stored: false }, { status: 403 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return NextResponse.json({ stored: false }, { status: 429 });

  let body: Record<string, unknown> | null;
  try {
    body = (await request.json()) as Record<string, unknown> | null;
  } catch {
    body = null;
  }
  const { id, at, analytics, marketing, version, lang } = body ?? {};
  if (
    typeof id !== "string" ||
    !/^[a-z0-9-]{8,64}$/.test(id) ||
    typeof at !== "string" ||
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(at) ||
    typeof analytics !== "boolean" ||
    typeof marketing !== "boolean" ||
    !Number.isInteger(version) ||
    (lang !== "cs" && lang !== "en" && lang !== "de")
  ) {
    return NextResponse.json({ stored: false }, { status: 400 });
  }

  // Vercel's database integration may use either pair of names.
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return NextResponse.json({ stored: false });

  const record = JSON.stringify({ analytics, marketing, version, lang, at, receivedAt: new Date().toISOString() });
  try {
    // NX: a repeated request never overwrites the original record.
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(["SET", `consent:${id}:${at}`, record, "EX", KEEP_SECONDS, "NX"]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const result = (await response.json()) as { result?: unknown; error?: string };
    // "OK" = saved now, null = this exact choice was already saved.
    const stored = response.ok && (result.result === "OK" || result.result === null);
    if (!stored) console.error("[consent] not stored", response.status, result.error);
    return NextResponse.json({ stored });
  } catch (error) {
    console.error("[consent] not stored", error instanceof Error ? error.message : error);
    return NextResponse.json({ stored: false });
  }
}
