/* The catalogue kept between visits: only the exact files run, anything else is today's way.
   Run: node --test builder/test_kept_catalogue.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const shell = readFileSync(new URL("./src/index.shell.html", import.meta.url), "utf8");
const src = shell.slice(shell.indexOf('  const KEEP = "m164-app"'), shell.indexOf("  let early = null;"));
const print = s => createHash("sha256").update(s).digest("hex").slice(0, 12);
const CAT = '{"n":1,"c":"caf\\u00e9"}', CODE = "const x='\u00e9';";
const full = k => new URL(k, "https://x.test/").href;
function rig(o = {}) {
  const kept = new Map(Object.entries(o.kept || {}).map(([k, v]) => [full(k), v])), asked = [], win = { name: o.name || "" };
  const box = {
    match: async k => { if (o.hang || (o.hangCore && k.includes("p/core-"))) await new Promise(() => {}); return kept.has(full(k)) ? new Response(kept.get(full(k))) : undefined; },
    keys: async () => [...kept.keys()].map(url => ({ url })), delete: async k => kept.delete(k.url || full(k)),
    put: async (k, r) => { if (o.fullDisk) throw new Error("quota"); kept.set(full(k), Buffer.from(await r.arrayBuffer()).toString()); } };
  const caches = { open: async () => { if (o.refused) throw new Error("no"); return box; }, delete: async () => { kept.clear(); return true; } };
  if (!o.noCaches) win.caches = caches;
  const session = new Map(Object.entries(o.session || {})); let reloads = 0, stopped = 0;
  const f = new Function("window", "caches", "sessionStorage", "location", "navigator", "fetch", "CORE_URL", "CAT_VER", "CAT_SRC", "setTimeout", "clearTimeout",
    src + "; return { keptApp, keepApp, dropKept };")(win, caches, { getItem: k => session.get(k) || null, setItem: (k, v) => { if (o.noNotes) throw new Error("quota"); session.set(k, v); } },
    { reload: () => reloads++ }, { connection: { saveData: !!o.saveData } },
    async (u, how = {}) => { asked.push(u);
      if (o.stall) {        // "answer": none comes; "body": it starts and hangs; "slow": it keeps moving, longer than the limit in all
        const bytes = Buffer.from(CODE); let n = 0;
        const end = new Promise((_, no) => how.signal?.addEventListener("abort", () => { stopped++; no(new Error("stopped")); })); end.catch(() => {});
        if (o.stall === "answer") await end;
        return new Response(new ReadableStream({ pull: async c => {
          if (o.stall === "body" && n) return end;
          if (n) await new Promise(f => setTimeout(f, 12));
          n < bytes.length ? c.enqueue(bytes.subarray(n, ++n)) : c.close(); } }, { highWaterMark: 0 }));
      }
      if (o.offline) throw new Error("offline"); return new Response(o.served ?? CODE, { status: o.status || 200 }); },
    o.off ? undefined : "p/core-" + print(CODE) + ".js", o.off ? undefined : print(CAT), o.src ?? CAT, (fn, ms) => setTimeout(fn, ms / 100), clearTimeout);
  return { ...f, kept, asked, win, session, reloads: () => reloads, stopped: () => stopped };
}
const ck = "p/kept-catalogue?v=" + print(CAT), pk = "p/core-" + print(CODE) + ".js";
const nothing = async o => { const r = rig(o); assert.equal(await r.keptApp(), ""); assert.equal(r.win.__M164_CAT, undefined); return r; };

test("a visit keeps both files, and the next one runs them without the network", async () => {
  const a = rig(); await a.keepApp(); assert.deepEqual([...a.kept.keys()].sort(), [full(pk), full(ck)].sort());
  const b = rig({ kept: { [ck]: CAT, [pk]: CODE }, offline: true });
  assert.equal(await b.keptApp(), CODE); assert.equal(b.win.__M164_CAT, CAT); assert.equal(b.asked.length, 0);
});
test("today's way: nothing kept, older, damaged, refused, hanging, not supported, or switched off", async () => {
  assert.equal((await nothing({})).asked.length, 0);
  await nothing({ kept: { "p/kept-catalogue?v=000000000000": CAT, [pk]: CODE } });
  const d = await nothing({ kept: { [ck]: CAT.slice(0, -3), [pk]: CODE } }); await d.keepApp(); assert.equal(await d.keptApp(), CODE);
  await nothing({ refused: true }); await nothing({ hang: true }); await nothing({ noCaches: true });
  await nothing({ kept: { [ck]: CAT, [pk]: CODE }, session: { "m164-nokeep": "1" } });
});
test("today's way when the small app file is missing, wrong or cannot be reached", async () => {
  await nothing({ kept: { [ck]: CAT }, status: 404 }); await nothing({ kept: { [ck]: CAT }, offline: true });
  await nothing({ kept: { [ck]: CAT }, served: "<html>sign in to the wifi" });
  assert.equal(await rig({ kept: { [ck]: CAT, [pk]: "damaged" } }).keptApp(), CODE);
  const r = await nothing({ kept: { [ck]: CAT, [pk]: "damaged" }, offline: true }); assert.deepEqual([...r.kept.keys()], [full(ck)]);      // so keepApp fetches a good one
});
test("today's way when the small app file hangs, before or after it starts, and a slow one is left to finish", { timeout: 5000 }, async () => {
  for (const stall of ["answer", "body"]) {
    const r = await nothing({ kept: { [ck]: CAT }, stall });
    assert.equal(r.stopped(), 1); assert.ok(r.kept.has(full(ck)));      // stopped, and the good catalogue stays
  }
  const slow = rig({ kept: { [ck]: CAT }, stall: "slow" }), from = Date.now();
  assert.equal(await slow.keptApp(), CODE); assert.ok(Date.now() - from > 80); assert.equal(slow.stopped(), 0);
});
test("today's way when the browser's store answers for the catalogue and then stops", { timeout: 5000 }, async () => {
  for (const kept of [{ [ck]: CAT, [pk]: CODE }, { [ck]: CAT }]) {
    const r = await nothing({ kept, hangCore: true }); assert.equal(r.asked.length, 0); assert.ok(r.kept.has(full(ck)));
  }
});
test("switched off in the builder: nothing kept is used or made, and what was kept is deleted", async () => {
  const r = rig({ kept: { [ck]: CAT, [pk]: CODE }, off: true }); await new Promise(f => setTimeout(f, 10));
  assert.equal(r.kept.size, 0); assert.equal(await r.keptApp(), ""); await r.keepApp();
  assert.deepEqual([r.kept.size, r.asked.length], [0, 0]); rig({ off: true, noCaches: true });
  const on = rig({ kept: { [ck]: CAT, [pk]: CODE } }); await new Promise(f => setTimeout(f, 10)); assert.equal(on.kept.size, 2);
});
test("one catalogue at a time, never the wrong one, and a full disk is harmless", async () => {
  const r = rig({ kept: { "p/kept-catalogue?v=000000000000": "old", "p/core-000000000000.js": "old" } }); await r.keepApp(); assert.equal(r.kept.size, 2);
  assert.ok(r.kept.has(full(ck)));
  const w = rig({ src: "other" }); await w.keepApp(); assert.equal(w.kept.size, 0);
  await rig({ fullDisk: true }).keepApp();
  const s = rig({ saveData: true }); await s.keepApp(); assert.equal(s.asked.length, 0);
});
test("a kept copy that does not run is thrown away and the page loads again, once", async () => {
  const r = rig({ kept: { [ck]: CAT } }); r.dropKept(); await new Promise(f => setTimeout(f, 60));
  assert.equal(r.kept.size, 0); assert.equal(r.reloads(), 1); assert.equal(r.session.get("m164-nokeep"), "1"); assert.equal(await r.keptApp(), "");
});
test("the same when the browser refuses the note: thrown away, loaded again once, and never run again in this tab", async () => {
  const r = rig({ kept: { [ck]: CAT, [pk]: CODE }, noNotes: true }); r.dropKept(); await new Promise(f => setTimeout(f, 60));
  assert.deepEqual([r.kept.size, r.reloads(), r.win.name], [0, 1, "m164-nokeep"]);
  const next = await nothing({ kept: { [ck]: CAT, [pk]: CODE }, noNotes: true, name: r.win.name });      // even if the copies could not be deleted
  await next.keepApp(); assert.equal(next.asked.length, 0);
});
