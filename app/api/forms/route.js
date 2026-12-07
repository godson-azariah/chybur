// Receives the Contact and Careers forms and forwards each submission, as the
// same multipart form data (the CV file included), to FORMS_WEBHOOK_URL: any
// form service or automation that accepts a POST (Formspree, Make, Zapier,
// a CRM webhook). Until that variable is set, submissions are refused with a
// 503, so the form shows its error message instead of pretending it was sent.

const REQUIRED = {
  contact: ["firstName", "lastName", "email", "company", "need"],
  apply: ["fullName", "email", "roleInterest", "resume"],
};
const MAX_CV_BYTES = 5 * 1024 * 1024;

export async function POST(request) {
  let data;
  try {
    data = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  const kind = data.get("form");
  if (!REQUIRED[kind]) return Response.json({ ok: false, error: "unknown-form" }, { status: 400 });

  // Bots fill in the hidden "website" field: accept quietly and drop it.
  if (data.get("website")) return Response.json({ ok: true });

  const missing = REQUIRED[kind].filter((k) => {
    const v = data.get(k);
    return !v || (typeof v === "string" ? !v.trim() : v.size === 0);
  });
  if (missing.length) return Response.json({ ok: false, error: "missing", fields: missing }, { status: 400 });

  const cv = data.get("resume");
  if (cv && typeof cv !== "string" && cv.size > MAX_CV_BYTES) {
    return Response.json({ ok: false, error: "file-too-large" }, { status: 413 });
  }

  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false, error: "not-configured" }, { status: 503 });

  data.delete("website");
  try {
    const res = await fetch(url, { method: "POST", body: data, headers: { Accept: "application/json" } });
    return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  } catch {
    return Response.json({ ok: false, error: "forward-failed" }, { status: 502 });
  }
}
