// push-send: the wiring. What it does is in handler.ts (and fcm.ts for Android); verify_jwt = false, see there.
import { createClient } from "jsr:@supabase/supabase-js@2";
import { handle } from "./handler.ts";

Deno.serve((req: Request) => {
  const admin = createClient(Deno.env.get("SUPABASE_URL") || "http://missing", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "missing", {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return handle(req, {
    env: (name) => Deno.env.get(name),
    rpc: (name, args) => admin.rpc(name, args),
    forget: (tokens) => admin.from("push_tokens").delete().in("token", tokens),
    fetch: (url, init) => fetch(url, init),
  });
});
