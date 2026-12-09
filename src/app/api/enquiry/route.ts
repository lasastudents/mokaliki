import { enquirySchema } from "@/lib/enquiry";

// Very small in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many submissions. Please try again shortly or contact us on WhatsApp." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    // Silently accept honeypot hits so bots learn nothing.
    if (fieldErrors.website) return Response.json({ ok: true });
    return Response.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const e = parsed.data;
  const subject = e.type === "quote" ? `Quote request: ${e.service || "General"} — ${e.name}` : `Website enquiry: ${e.subject || "General"} — ${e.name}`;
  const rows: [string, string][] = [
    ["Type", e.type === "quote" ? "Quotation request" : "Contact enquiry"],
    ["Name", e.name],
    ["Company", e.company],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Service", e.service],
    ["Site location", e.location],
    ["Timeline", e.timeline],
    ["Subject", e.subject],
  ].filter(([, v]) => v) as [string, string][];
  const html = `<h2>${esc(subject)}</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${esc(e.message)}</p>`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL || "Mokaliki Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.info("[enquiry] Email not configured (RESEND_API_KEY / ENQUIRY_TO_EMAIL). Received:", { emailSubject: subject, ...e });
    return Response.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: to.split(","), reply_to: e.email, subject, html }),
  });

  if (!res.ok) {
    console.error("[enquiry] Email send failed", res.status, await res.text());
    return Response.json({ ok: false, error: "We couldn't send your message. Please call or WhatsApp us." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
