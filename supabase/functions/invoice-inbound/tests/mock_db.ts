export type CatalogueRow = { car_number: string; brand: string; brands: string[] };
export type AliasRow = { old_number: string; new_number: string };

export type MockStats = {
  ilikeCalls: number;
  inFlight: number;
  maxInFlight: number;
  ilikeDelayMs: number;
};

function decodeInList(raw: string): string[] {
  const inner = decodeURIComponent(raw).replace(/^\(/, "").replace(/\)$/, "");
  if (!inner) return [];
  return inner.split(",").map(s => s.replace(/^"/, "").replace(/"$/, ""));
}

function rawQueryParam(path: string, key: string): string | null {
  const q = path.includes("?") ? path.slice(path.indexOf("?") + 1) : "";
  for (const part of q.split("&")) {
    const eq = part.indexOf("=");
    const k = decodeURIComponent(eq < 0 ? part : part.slice(0, eq));
    if (k === key) return eq < 0 ? "" : part.slice(eq + 1);
  }
  return null;
}

function ilikeToRegExp(pattern: string): RegExp {
  const decoded = decodeURIComponent(pattern);
  const escaped = decoded.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/[%*]/g, ".*");
  return new RegExp("^" + escaped + "$", "i");
}

export function makeMockDb(
  releases: CatalogueRow[],
  aliases: AliasRow[],
  stats: MockStats = { ilikeCalls: 0, inFlight: 0, maxInFlight: 0, ilikeDelayMs: 0 },
) {
  const db = async (path: string, _init?: RequestInit): Promise<Response> => {
    const url = new URL("http://mock.local" + path);
    if (url.pathname.endsWith("/catalogue_releases") || path.includes("/catalogue_releases")) {
      const car = rawQueryParam(path, "car_number") || "";
      if (car.startsWith("in.")) {
        const wanted = new Set(decodeInList(car.slice(3)));
        const rows = releases.filter(r => wanted.has(r.car_number));
        return Response.json(rows);
      }
      if (car.startsWith("ilike.")) {
        stats.ilikeCalls++;
        stats.inFlight++;
        stats.maxInFlight = Math.max(stats.maxInFlight, stats.inFlight);
        try {
          if (stats.ilikeDelayMs) await new Promise(r => setTimeout(r, stats.ilikeDelayMs));
          const re = ilikeToRegExp(car.slice(6));
          const limit = Number(rawQueryParam(path, "limit") || "50");
          const rows = releases.filter(r => re.test(r.car_number)).slice(0, limit);
          return Response.json(rows);
        } finally {
          stats.inFlight--;
        }
      }
      return Response.json([]);
    }
    if (path.includes("/catalogue_aliases")) {
      const car = rawQueryParam(path, "old_number") || "";
      if (car.startsWith("in.")) {
        const wanted = new Set(decodeInList(car.slice(3)));
        return Response.json(aliases.filter(a => wanted.has(a.old_number)));
      }
      return Response.json([]);
    }
    return new Response("not found", { status: 404 });
  };
  return { db, stats };
}
