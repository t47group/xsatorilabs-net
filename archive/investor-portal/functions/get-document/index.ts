// Serves one investor document to a verified investor who is allowed to see it.
// - The caller's JWT identifies them; access is decided in the database (authorize_download).
// - Files are read with the service role, which never leaves this function.
// - Every attempt is logged: "denied", "requested", and "served" once the whole file has streamed out.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const BUCKET = "investor-materials";
const ALLOWED = new Set(
  ["https://xsatorilabs.net", "https://www.xsatorilabs.net"].concat(
    (Deno.env.get("EXTRA_ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean),
  ),
);

function cors(origin: string | null): Record<string, string> {
  const h: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Expose-Headers": "content-disposition",
    "Vary": "Origin",
  };
  if (origin && ALLOWED.has(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

function json(status: number, body: unknown, origin: string | null) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" }, origin);

  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  let documentId = "";
  try { documentId = String((await req.json()).document_id ?? ""); } catch { /* bad body */ }
  if (!token || !/^[0-9a-f-]{36}$/i.test(documentId)) return json(400, { error: "bad_request" }, origin);

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  if (userErr || !userData?.user) return json(401, { error: "not_signed_in" }, origin);

  const ip = (req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const ua = req.headers.get("user-agent") ?? "";
  const { data: grant, error: rpcErr } = await admin.rpc("authorize_download", {
    p_user: userData.user.id, p_document: documentId, p_ip: ip, p_ua: ua,
  });
  if (rpcErr) return json(500, { error: "server_error" }, origin);
  if (!grant) return json(403, { error: "not_available" }, origin);

  const { data: blob, error: dlErr } = await admin.storage.from(BUCKET).download(grant.storage_path);
  if (dlErr || !blob) return json(404, { error: "file_missing" }, origin);

  // Count bytes as they leave; log "served" only after the full file has been sent.
  let sent = 0;
  const counter = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, ctl) { sent += chunk.byteLength; ctl.enqueue(chunk); },
    flush() {
      EdgeRuntime.waitUntil(
        admin.rpc("mark_served", { p_event: grant.event_id, p_bytes: sent }).then(() => {}),
      );
    },
  });

  const name = String(grant.file_name ?? "document").replace(/[^\w.\- ]+/g, "_");
  return new Response(blob.stream().pipeThrough(counter), {
    status: 200,
    headers: {
      ...cors(origin),
      "Content-Type": grant.content_type || blob.type || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
