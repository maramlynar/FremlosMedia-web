import { NextRequest, NextResponse } from "next/server";

const rateLimitWindowMs = 60_000;
const rateLimitMax = 8;
const requestsByIp = new Map<string, number[]>();

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  category?: string;
  budget?: string;
  deadline?: string;
  message?: string;
  website?: string;
};

function clean(value: unknown, max = 300) {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().slice(0, max);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  const history = requestsByIp.get(ip) ?? [];
  const fresh = history.filter((timestamp) => now - timestamp < rateLimitWindowMs);
  fresh.push(now);
  requestsByIp.set(ip, fresh);
  return fresh.length <= rateLimitMax;
}

// At least 6 digits, optionally with +, spaces, dashes or brackets.
function isPhone(value: string) {
  return /^\+?[\d\s().-]{6,25}$/.test(value) && (value.match(/\d/g)?.length ?? 0) >= 6;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

async function sendViaResend(payload: {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  budget: string;
  deadline: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || "info@fremlosmedia.cz";
  const from = process.env.CONTACT_FROM || "KUKIN Media <onboarding@resend.dev>";
  const allowLogOnly = process.env.CONTACT_ALLOW_LOG_ONLY === "true";

  if (!apiKey || !to) {
    if (allowLogOnly) {
      return { sent: false, mode: "log-only" as const };
    }
    throw new Error("Missing contact email configuration.");
  }

  const rows: Array<[string, string]> = [
    ["Name", payload.name],
    ["Email", payload.email || "-"],
    ["Phone", payload.phone || "-"],
    ["Company", payload.company || "-"],
    ["Category", payload.category],
    ["Budget", payload.budget || "-"],
    ["Deadline", payload.deadline || "-"],
  ];
  const html = `
    <h2>New inquiry</h2>
    ${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("\n")}
    <p><strong>Message:</strong><br/>${escapeHtml(payload.message || "-").replace(/\n/g, "<br/>")}</p>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New inquiry: ${payload.category}`,
      // Replies go to the client when they left an e-mail address.
      ...(payload.email ? { reply_to: payload.email } : {}),
      html,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend error: ${details}`);
  }

  return { sent: true, mode: "resend" as const };
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ ok: false, message: "Too many requests." }, { status: 429 });
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON body." }, { status: 400 });
  }

  if (clean(body.website, 120)) {
    return NextResponse.json({ ok: true, message: "Accepted." });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const company = clean(body.company, 140);
  const category = clean(body.category, 80);
  const budget = clean(body.budget, 80);
  const deadline = clean(body.deadline, 40);
  const message = clean(body.message, 4000);

  // A name and one way to reach the client are required, the rest is optional.
  if (!name || (!email && !phone)) {
    return NextResponse.json({ ok: false, message: "Name and an e-mail or phone are required." }, { status: 400 });
  }

  if (email && !isEmail(email)) {
    return NextResponse.json({ ok: false, message: "Invalid email." }, { status: 400 });
  }

  if (phone && !isPhone(phone)) {
    return NextResponse.json({ ok: false, message: "Invalid phone." }, { status: 400 });
  }

  try {
    const delivery = await sendViaResend({
      name,
      email,
      phone,
      company,
      category,
      budget,
      deadline,
      message,
    });

    if (delivery.mode === "log-only") {
      console.info("[contact] log-only submission", { name, email, phone, company, category, budget, deadline, message });
      return NextResponse.json(
        { ok: true, message: "Accepted in log-only mode (CONTACT_ALLOW_LOG_ONLY=true)." },
        { status: 202 }
      );
    }

    return NextResponse.json({ ok: true, message: "Inquiry sent." });
  } catch (error) {
    console.error("[contact] failed", error);
    const message = error instanceof Error ? error.message : "Failed to send inquiry.";
    return NextResponse.json({ ok: false, message }, { status: 502 });
  }
}
