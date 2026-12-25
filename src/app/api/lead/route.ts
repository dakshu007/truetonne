import { checkLead } from "@/lib/lead";

/**
 * Receives the sign-up form and passes it on to LEAD_WEBHOOK_URL.
 * That can be a Google Sheet (Apps Script), Zapier, Make, Slack or your own server.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send JSON." }, { status: 400 });
  }

  const { lead, errors } = checkLead(body);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const { website, ...details } = lead;
  // A robot filled the hidden field. Say yes and drop it.
  if (website) return Response.json({ ok: true });

  const target = process.env.LEAD_WEBHOOK_URL;
  if (!target) {
    console.error("LEAD_WEBHOOK_URL is not set, so this sign-up was not saved.");
    return Response.json({ error: "Sign-ups are not connected yet." }, { status: 503 });
  }

  try {
    const reply = await fetch(target, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...details, at: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!reply.ok) throw new Error(`Webhook answered ${reply.status}`);
  } catch (error) {
    console.error("Could not pass on a sign-up:", error);
    return Response.json({ error: "Could not save your details." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
