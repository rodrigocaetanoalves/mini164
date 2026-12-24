import { handle, type Env } from "./handler.ts";
import { pdfToText } from "./pdftext.ts";

// Edge Function secrets cannot be set from here, so the two Resend secrets live in Supabase Vault
// and are read with the service role through public.invoice_inbound_secrets (service_role only).
// A real Edge Function secret, if set later, takes precedence.
let vaultCache: Record<string, string> | null = null, vaultAt = 0;
async function vaultSecrets(): Promise<Record<string, string>> {
  if (vaultCache && Date.now() - vaultAt < 300_000) return vaultCache;
  const SB = Deno.env.get("SUPABASE_URL")!, SK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const r = await fetch(SB + "/rest/v1/rpc/invoice_inbound_secrets", { method: "POST", headers: { apikey: SK, Authorization: "Bearer " + SK, "Content-Type": "application/json" }, body: "{}" });
  if (!r.ok) return {};
  vaultCache = await r.json(); vaultAt = Date.now();
  return vaultCache || {};
}
async function envWithVault(): Promise<Env> {
  const need = ["RESEND_WEBHOOK_SECRET", "RESEND_API_KEY"].filter(k => !Deno.env.get(k));
  const v = need.length ? await vaultSecrets().catch(() => ({})) : {};
  return { get: (k: string) => Deno.env.get(k) || (v as Record<string, string>)[k] || undefined };
}

Deno.serve(async (req) => {
  try { return await handle(req, await envWithVault(), { fetch, pdfToText, now: () => Date.now() }); }
  catch (e) {
    console.error("invoice-inbound", e && (e as Error).message);
    return new Response(JSON.stringify({ error: "internal" }), { status: 500, headers: { "content-type": "application/json" } });
  }
});
