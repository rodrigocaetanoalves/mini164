/* Catching up a kept catalogue from p/delta/. Run: node --test builder/test_catalogue_catch_up.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const shell = readFileSync(join(HERE, "src/index.shell.html"), "utf8");
const src = shell.slice(shell.indexOf('  const KEEP = "m164-app"'), shell.indexOf("  let early = null;"));
const print = s => createHash("sha256").update(s).digest("hex");
const ver = s => print(s).slice(0, 12);
const full = k => new URL(k, "https://x.test/").href;
const CODE = "1;";
const core = "p/core-" + ver(CODE) + ".js";

function python(script) {
  const r = spawnSync("python3", ["-c", script], { encoding: "utf8", cwd: HERE, maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(r.stderr || r.stdout || "python3 failed");
  return r.stdout;
}

const work = mkdtempSync(join(tmpdir(), "catch-up-"));
mkdirSync(join(work, "delta"));
python(`
import json, os, random, sys
sys.path.insert(0, ${JSON.stringify(HERE)})
import catalogue_delta as cd

work = ${JSON.stringify(work)}
delta_dir = os.path.join(work, "delta")

def shelf(rows, titles=None, d_v=None, m_hid=None, cb_x=None, cb_v=None):
    n = len(rows)
    titles = titles or [r[1] for r in rows]
    d_v = [8.0, 12.5] if d_v is None else list(d_v)
    m_hid = list(range(n)) if m_hid is None else list(m_hid)
    cb_x = [] if cb_x is None else list(cb_x)
    cb_v = [] if cb_v is None else list(cb_v)
    c = {
        "n": {"v": [r[0] for r in rows]},
        "t": {"v": titles},
        "v": {"v": [r[2] for r in rows], "d": d_v},
        "hid": {"v": [0] * n, "m": m_hid, "d": [1]},
        "cb": {"x": cb_x, "v": cb_v, "d": ["Blue", "Red"]},
    }
    return {"n": n, "f": list(c.keys()), "c": c}

cats = [
    shelf([("MGT001", "Porsche 911", 0)]),
    shelf([("MGT001", "Porsche 911", 0), ("MGT002", "BMW M3", 1)]),
    shelf([("MGT001", "New Title", 2), ("MGT002", "BMW M3", 1)], d_v=[8.0, 12.5, 19.99]),
    shelf([("MGT001", "New Title", 2), ("MGT002", "BMW M3", 1), ("MGT003", "Datsun 510", 0)],
          d_v=[8.0, 12.5, 19.99], m_hid=[0, 1, 2], cb_x=[2, 0], cb_v=[1, 0]),
]
texts = []
for i, obj in enumerate(cats):
    raw = cd.dump_catalogue(obj)
    path = os.path.join(work, "c%d.json" % i)
    open(path, "wb").write(raw)
    texts.append(raw.decode("utf-8"))

published = os.path.join(work, "published-index.json")
for a, b in ((0, 1), (1, 2), (2, 3)):
    path, reason = cd.write_catalogue_delta(os.path.join(work, "c%d.json" % a), os.path.join(work, "c%d.json" % b), delta_dir)
    if reason:
        raise SystemExit(reason)
    cd.write_delta_index(path, published, delta_dir)
    published_bytes = open(os.path.join(delta_dir, "index.json"), "rb").read()
    open(published, "wb").write(published_bytes)

open(os.path.join(work, "catalogues.json"), "w").write(json.dumps(texts))

rnd = random.Random(7)
cases = []
def val():
    return rnd.choice([8.0, 1e-5, -0.0, 3, None, True, 'a,"]}\\\\', "é🇺🇸\\n", [1, 2.5, 'x:"y'], {"k": [1.0, {"z": "}"}]}])
while len(cases) < 3000:
    n = rnd.randint(1, 7)
    k = n + rnd.randint(0, 4)
    N = [str(i) for i in range(k)]
    od = [val() for _ in range(rnd.randint(0, 3))]
    nd = od + [val() for _ in range(rnd.randint(0, 2))]
    dv = [val() for _ in range(n)]
    nv = [val() if rnd.random() < .3 else v for v in dv] + [val() for _ in range(k - n)]
    om = sorted(rnd.sample(range(n), rnd.randint(0, n)))
    nm = sorted(rnd.sample(range(k), rnd.randint(0, k)))
    ox = rnd.sample(range(n), rnd.randint(0, n))
    nx = [r for r in ox if rnd.random() < .7]
    for r in rnd.sample(range(k), k):
        if r not in ox and rnd.random() < .5:
            nx.insert(rnd.randint(0, len(nx)), r)
    oxv = dict((r, val()) for r in ox)
    nxv = [oxv[r] if r in oxv and rnd.random() < .7 else val() for r in nx]
    o = {"n": n, "f": ["n", "t", "s"], "c": {"n": {"v": N[:n]}, "t": {"v": dv, "m": om, "d": od}, "s": {"x": ox, "v": [oxv[r] for r in ox], "d": od}}}
    w = {"n": k, "f": ["n", "t", "s"], "c": {"n": {"v": N}, "t": {"v": nv, "m": nm, "d": nd}, "s": {"x": nx, "v": nxv, "d": nd}}}
    if rnd.random() < .2:
        w["f"] = w["f"] + ["zz"]
        w["c"]["zz"] = {"v": [val() for _ in range(k)]}
    A, B = cd.dump_catalogue(o), cd.dump_catalogue(w)
    d, reason = cd.build_catalogue_delta(A, B)
    if d:
        cases.append([A.decode(), cd.dump_catalogue(d).decode(), B.decode()])
open(os.path.join(work, "cases.json"), "w").write(json.dumps(cases))
`);

const catalogues = JSON.parse(readFileSync(join(work, "catalogues.json"), "utf8"));
const cases = JSON.parse(readFileSync(join(work, "cases.json"), "utf8"));
const site = join(work, "delta");

function rig({ kept, ver: catVer, change = (u, t) => t, speed = 100 }) {
  const m = new Map(Object.entries(kept).map(([k, v]) => [full(k), v])), asked = [], win = { name: "" };
  const box = {
    match: async k => m.has(full(k)) ? new Response(m.get(full(k))) : undefined,
    keys: async () => [...m.keys()].map(url => ({ url })),
    delete: async k => m.delete(k.url || full(k)),
    put: async (k, r) => { m.set(full(k), await r.text()); },
  };
  const caches = { open: async () => box, delete: async () => { m.clear(); } };
  win.caches = caches;
  const fetch = async (u, how = {}) => {
    asked.push(u);
    if (u === core) return new Response(CODE);
    let t;
    try { t = readFileSync(join(site, u.replace(/^.*p\/delta\//, "").split("?")[0]), "utf8"); } catch {}
    t = change(u, t);
    if (t === "hang") await new Promise((_, no) => { how.signal?.addEventListener("abort", () => no(new Error("stopped"))); });
    return t === undefined ? new Response("", { status: 404 }) : new Response(t);
  };
  const f = new Function("window", "caches", "sessionStorage", "location", "navigator", "fetch", "CORE_URL", "CAT_VER", "CAT_SRC", "setTimeout", "clearTimeout",
    src + ";return{keptApp,keepApp,newCatalogue}");
  return {
    ...f(win, caches, { getItem: () => null }, {}, {}, fetch, core, catVer, "", (g, ms) => setTimeout(g, ms / speed), (id) => clearTimeout(id)),
    m, asked, win,
  };
}

const keptOf = s => ({ ["p/kept-catalogue?v=" + ver(s)]: s });
const newest = catalogues[3];
const isDelta = u => /delta\/[0-9a-f]+-/.test(u);

test("one step catches up to the exact catalogue text", async () => {
  const r = rig({ kept: keptOf(catalogues[2]), ver: ver(newest), speed: 1 });
  assert.equal(await r.keptApp(), CODE);
  assert.equal(r.win.__M164_CAT, newest);
  assert.ok(r.asked.some(u => u.includes("p/delta/")));
});

test("several steps catch up to the exact catalogue text", async () => {
  const r = rig({ kept: keptOf(catalogues[0]), ver: ver(newest), speed: 1 });
  assert.equal(await r.keptApp(), CODE);
  assert.equal(r.win.__M164_CAT, newest);
  assert.equal(r.asked.filter(isDelta).length, 3);
});

test("a current copy asks for no delta", async () => {
  const r = rig({ kept: keptOf(newest), ver: ver(newest), speed: 1 });
  assert.equal(await r.keptApp(), CODE);
  assert.equal(r.win.__M164_CAT, newest);
  assert.ok(!r.asked.some(u => u.includes("delta")));
});

test("a first visit asks for no delta", async () => {
  const r = rig({ kept: {}, ver: ver(newest) });
  assert.equal(await r.keptApp(), "");
  assert.equal(r.asked.length, 0);
});

const bad = {
  "the index is missing": (u, t) => u.includes("index") ? undefined : t,
  "the index is not JSON": (u, t) => u.includes("index") ? "<html>" : t,
  "the index is hanging": (u, t) => u.includes("index") ? "hang" : t,
  "the index has no path": (u, t) => u.includes("index") ? '{"chain":[]}' : t,
  "a delta is missing": (u, t) => isDelta(u) ? undefined : t,
  "a delta is cut": (u, t) => isDelta(u) ? t.slice(0, -9) : t,
  "a delta is altered": (u, t) => isDelta(u) ? t.replace(/"t":\{"v_set":\[\[(\d+),"/, '"t":{"v_set":[[$1,"X') : t,
  "a delta is hanging": (u, t) => isDelta(u) ? "hang" : t,
  "the sha256 is wrong": (u, t) => isDelta(u) ? t.replace(/"sha256":"./, '"sha256":"z') : t,
};
for (const [name, change] of Object.entries(bad)) {
  test("falls back when " + name, { timeout: 5000 }, async () => {
    const from = name.includes("altered") ? catalogues[1] : catalogues[2];
    const r = rig({ kept: keptOf(from), ver: ver(newest), change, speed: name.includes("hanging") ? 100 : 1 });
    assert.equal(await r.keptApp(), "");
    assert.equal(r.win.__M164_CAT, undefined);
  });
}

test("falls back when the kept copy is damaged", async () => {
  const r = rig({ kept: { ["p/kept-catalogue?v=" + ver(catalogues[2])]: catalogues[2].slice(0, -3) }, ver: ver(newest), speed: 1 });
  assert.equal(await r.keptApp(), "");
  assert.equal(r.win.__M164_CAT, undefined);
});

test("newCatalogue matches the Python result on seeded random cases", () => {
  const { newCatalogue } = rig({ kept: {}, ver: "x" });
  assert.equal(cases.length, 3000);
  for (const [a, d, b] of cases) assert.equal(newCatalogue(a, d), b);
});

test.after(() => { rmSync(work, { recursive: true, force: true }); });
