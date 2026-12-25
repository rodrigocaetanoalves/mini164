import { getDocumentProxy } from "npm:unpdf@0.12.1";
// Text of a PDF as lines: items grouped by their baseline, cells separated by tabs.
export async function pdfToText(b: Uint8Array): Promise<string> {
  const pdf = await getDocumentProxy(b);
  const out: string[] = [];
  for (let p = 1; p <= Math.min(pdf.numPages, 10); p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const rows = new Map<number, { x: number; s: string; w: number }[]>();
    for (const it of tc.items as any[]) {
      if (!it.str || !it.str.trim()) continue;
      const y = Math.round(it.transform[5] / 3) * 3;
      (rows.get(y) || rows.set(y, []).get(y)!).push({ x: it.transform[4], s: it.str, w: it.width || 0 });
    }
    for (const y of [...rows.keys()].sort((a, b) => b - a)) {
      const cells = rows.get(y)!.sort((a, b) => a.x - b.x);
      let line = "", end = -1;
      for (const c of cells) { line += end < 0 ? c.s : (c.x - end > 12 ? "\t" : (c.x - end > 1 ? " " : "")) + c.s; end = c.x + c.w; }
      out.push(line.trim());
    }
  }
  return out.join("\n");
}
