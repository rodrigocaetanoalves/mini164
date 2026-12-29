// MYMINI164 - the daily news and events run.
//
// WHAT THIS IS FOR. Once a day, at eight in the morning in London, look at the sources
// that have been registered by hand, see what they have said since yesterday, and write
// down the FACTS: a maker has announced a car, a release date has moved, an expo has a
// date. Nothing here writes an opinion, and nothing here copies somebody else's article.
//
// WHAT IT WILL NOT DO, BY CONSTRUCTION AND NOT BY GOOD INTENTIONS.
//
//   - It reads robots.txt first, for every host, every run, and does not fetch a path the
//     host has disallowed for us. A source whose policy says no is recorded as such.
//   - It fetches ONE address per source per run, and waits between sources. A source
//     states its own minimum interval and the database will not offer it again until that
//     interval has passed.
//   - It never retries past a 401, 403 or 429, never follows a login, never answers a
//     challenge page. Those are the site saying no, and the answer to no is to stop.
//   - It stores the headline, which is a fact about what was said, and a summary THIS
//     PROGRAM WRITES from the structured facts it extracted. The source's own prose is
//     never stored. That is the difference between reporting that a thing was announced
//     and republishing somebody's article.
//   - It does not guess. An item it cannot classify from the words in its own title is
//     filed as news about the maker. Every item is held as a draft for a person to
//     look at, never published by this program.
//
// WHO MAY CALL IT. The scheduled job, which presents a secret that lives in the database
// and has never been anywhere else. Holding the publishable key is not enough, because
// the publishable key is in the page. JWT verification is deliberately off because the
// caller is a database job with no session; this function does its own check instead.

import { createClient } from 'jsr:@supabase/supabase-js@2';

const UA = 'MYMINI164NewsBot/1.0 (+https://mymini164.com; collector catalogue; contact via site)';
const FETCH_TIMEOUT_MS = 15000;
const PAUSE_BETWEEN_SOURCES_MS = 2000;
const MAX_ITEMS_PER_SOURCE = 25;

type Src = {
  key: string; name: string; url: string; feed_url: string | null;
  source_type: string; brands: string[]; region: string | null;
  supports_events: boolean; supports_releases: boolean; reliability: number;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function get(url: string): Promise<{ ok: boolean; status: number; body: string; why?: string }> {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: c.signal,
      redirect: 'follow',
      headers: { 'user-agent': UA, 'accept': 'application/rss+xml, application/atom+xml, application/xml, application/json;q=0.9, text/xml;q=0.8' },
    });
    const body = res.ok ? await res.text() : '';
    // 401, 403 and 429 are the site saying no, or saying not so fast. Either way this
    // stops here: there is no second attempt and no other way in.
    return { ok: res.ok, status: res.status, body, why: res.ok ? undefined : `HTTP ${res.status}` };
  } catch (e) {
    return { ok: false, status: 0, body: '', why: String(e).slice(0, 200) };
  } finally {
    clearTimeout(t);
  }
}

// robots.txt, read properly enough to be honest about it: the group for our agent if there
// is one, otherwise the group for everybody, and the longest matching rule wins, which is
// what the standard says and what a site owner expects.
function robotsAllows(robots: string, path: string): boolean {
  const lines = robots.split(/\r?\n/).map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean);
  const groups: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = [];
  let cur: { agents: string[]; rules: { allow: boolean; path: string }[] } | null = null;
  let lastWasAgent = false;
  for (const line of lines) {
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const field = m[1].toLowerCase(), value = m[2].trim();
    if (field === 'user-agent') {
      if (!cur || !lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else if (field === 'allow' || field === 'disallow') {
      if (!cur) { cur = { agents: ['*'], rules: [] }; groups.push(cur); }
      cur.rules.push({ allow: field === 'allow', path: value });
      lastWasAgent = false;
    } else {
      lastWasAgent = false;
    }
  }
  const mine = UA.split('/')[0].toLowerCase();
  const chosen = groups.find((g) => g.agents.some((a) => a !== '*' && mine.includes(a)))
              ?? groups.find((g) => g.agents.includes('*'));
  if (!chosen) return true;
  let best: { allow: boolean; len: number } | null = null;
  for (const r of chosen.rules) {
    if (r.path === '') continue;                     // "Disallow:" with nothing means allow all
    if (!path.startsWith(r.path)) continue;
    if (!best || r.path.length > best.len) best = { allow: r.allow, len: r.path.length };
  }
  return best ? best.allow : true;
}

const strip = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
   .replace(/<[^>]+>/g, ' ')
   .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
   .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ')
   // NUMERIC ENTITIES, WHICH FEEDS USE CONSTANTLY AND THE FIRST VERSION LEFT ALONE:
   // "NEED FOR STANCE FEST &#8211; KUNMING" went into the database exactly like that.
   .replace(/&#x([0-9a-f]+);/gi, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
   .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(parseInt(d, 10)))
   .replace(/\s+/g, ' ').trim();

function tag(block: string, name: string): string {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? strip(m[1]) : '';
}

function linkOf(block: string): string {
  const href = block.match(/<link[^>]*\bhref=["']([^"']+)["']/i);
  if (href) return href[1];
  return tag(block, 'link');
}

function imageOf(block: string): string | null {
  const enc = block.match(/<(?:enclosure|media:content|media:thumbnail)[^>]*\burl=["']([^"']+\.(?:jpe?g|png|webp))["']/i);
  return enc ? enc[1] : null;
}

// THE ONLY DATE THIS PROGRAM WILL BELIEVE is one the feed states in its own date field.
// A date read out of a headline is a guess, and a guessed release date is exactly the
// kind of invention that must not get in.
function dateOf(block: string): string | null {
  const raw = tag(block, 'pubDate') || tag(block, 'published') || tag(block, 'updated') || tag(block, 'dc:date');
  if (!raw) return null;
  const d = new Date(raw);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

function entries(xml: string): string[] {
  const out: string[] = [];
  const re = /<(item|entry)\b[\s\S]*?<\/\1>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) && out.length < MAX_ITEMS_PER_SOURCE * 3) out.push(m[0]);
  return out;
}

// CLASSIFYING WITHOUT GUESSING. If the title says what kind of thing it is, say so. If it
// does not, the item is a draft: a person decides, and nothing goes on the feed with a
// label this program made up.
function classify(title: string): string | null {
  const t = title.toLowerCase();
  if (/\b(collaboration|collab|partnership|teams? up)\b/.test(t)) return 'collaboration';
  if (/\b(exclusive|limited to|members? only|store exclusive|convention exclusive)\b/.test(t)) return 'exclusive';
  if (/\b(expo|convention|show|fair|festival|meet)\b/.test(t)) return 'event';
  if (/\b(pre-?order|coming soon|announce[ds]?|announcement|revealed|unveil(?:s|ed)?|teaser|upcoming)\b/.test(t)) return 'upcoming_release';
  if (/\b(released|now available|in stock|shipping|arrives?|out now|restock)\b/.test(t)) return 'new_release';
  return null;
}

// A CATALOGUE NUMBER IS ONLY TAKEN WHEN IT LOOKS LIKE ONE AND THE CATALOGUE HAS IT. The
// number is checked against the projection before it is attached, so a number that does
// not exist is never written against a story.
const NUMBERISH = /\b((?:MGT|KHMG|TW|T64|INNO|IN64|POP|TM|GDO|MD|MA|MS|ERA|BB|HW|TLV|LV)[A-Z]{0,4}[-]?\d{3,6}[A-Z0-9-]{0,6})\b/gi;

function candidateNumbers(title: string): string[] {
  const found = new Set<string>();
  let m: RegExpExecArray | null;
  NUMBERISH.lastIndex = 0;
  while ((m = NUMBERISH.exec(title))) found.add(m[1].toUpperCase().replace(/-/g, ''));
  return [...found];
}

// THE SUMMARY THIS PROGRAM WRITES. Facts it has established, in its own words. The
// source's sentences are not copied, not truncated, not paraphrased: they are not stored.
function ownSummary(o: { brands: string[]; numbers: string[]; published: string | null; source: string }): string | null {
  const bits: string[] = [];
  if (o.brands.length) bits.push(o.brands.join(' and '));
  if (o.numbers.length) bits.push(o.numbers.length === 1 ? `catalogue number ${o.numbers[0]}` : `catalogue numbers ${o.numbers.join(', ')}`);
  if (o.published) bits.push(`reported on ${o.published}`);
  if (!bits.length) return null;
  return `${bits.join(', ')}. Read from ${o.source}; follow the source for the full report.`;
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const secret = req.headers.get('x-job-secret') ?? '';
  const supa = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false } },
  );

  const { data: allowed, error: secErr } = await supa.rpc('verify_job_secret', { job: 'news', token: secret });
  if (secErr || allowed !== true) {
    return new Response(JSON.stringify({ error: 'not the scheduler' }), { status: 403, headers: { 'content-type': 'application/json' } });
  }

  const forced = url.searchParams.get('force') === '1';
  if (!forced) {
    const { data: due } = await supa.rpc('news_run_is_due');
    if (due !== true) {
      return new Response(JSON.stringify({ skipped: 'not due yet in London' }), { headers: { 'content-type': 'application/json' } });
    }
  }

  const { data: runId, error: startErr } = await supa.rpc('news_run_start', { trigger_name: forced ? 'manual' : 'schedule' });
  if (startErr) return new Response(JSON.stringify({ error: startErr.message }), { status: 500 });

  const errors: unknown[] = [];
  let checked = 0, succeeded = 0, failed = 0;

  try {
    const { data: sources } = await supa.rpc('news_sources_due');
    const list: Src[] = (sources ?? []) as Src[];

    // The catalogue numbers the projection actually has, so a number in a headline is
    // only attached when it names a release this system knows about.
    const { data: known } = await supa.from('catalogue_releases').select('car_number');
    const knownNumbers = new Set<string>((known ?? []).map((r: { car_number: string }) => r.car_number.toUpperCase()));

    for (const s of list) {
      if (checked > 0) await sleep(PAUSE_BETWEEN_SOURCES_MS);
      checked++;
      const target = s.feed_url ?? null;
      // NO FEED, NO FETCH. Walking a site's HTML looking for news is scraping; a feed is
      // the address a publisher put there for exactly this. A source without one is
      // registered and left alone until somebody finds its feed.
      if (!target) {
        await supa.rpc('news_source_result', { src_key: s.key, succeeded: false, err: 'no feed address registered' });
        failed++; errors.push({ source: s.key, why: 'no feed address registered' });
        continue;
      }

      let u: URL;
      try { u = new URL(target); } catch {
        await supa.rpc('news_source_result', { src_key: s.key, succeeded: false, err: 'feed address is not a URL' });
        failed++; continue;
      }

      const robots = await get(`${u.origin}/robots.txt`);
      // A robots.txt that cannot be read is treated as permission, which is the standard's
      // own reading of a missing file; one that can be read is obeyed to the letter.
      const allows = robots.ok ? robotsAllows(robots.body, u.pathname) : true;
      await supa.rpc('news_source_robots', { src_key: s.key, allows });
      if (!allows) {
        await supa.rpc('news_source_result', { src_key: s.key, succeeded: false, err: 'robots.txt disallows this path' });
        failed++; errors.push({ source: s.key, why: 'robots.txt disallows this path' });
        continue;
      }

      await sleep(500);
      const res = await get(target);
      if (!res.ok) {
        await supa.rpc('news_source_result', { src_key: s.key, succeeded: false, err: res.why ?? 'failed' });
        failed++; errors.push({ source: s.key, why: res.why });
        continue;
      }

      const items: Record<string, unknown>[] = [];
      for (const block of entries(res.body)) {
        if (items.length >= MAX_ITEMS_PER_SOURCE) break;
        const title = tag(block, 'title');
        if (title.length < 4) continue;
        const link = linkOf(block) || s.url;
        const published = dateOf(block);

        const numbers = candidateNumbers(title).filter((n) => knownNumbers.has(n));
        const named = s.brands.filter((b) => title.toLowerCase().includes(b.toLowerCase()));

        // RELEVANCE, STATED RATHER THAN ASSUMED, AND THE DIFFERENCE BETWEEN THE TWO KINDS
        // OF SOURCE. A maker's own feed is about that maker, so everything on it carries
        // that name. A publication writes about the whole hobby, so an item earns a name
        // only by saying it: the first version handed every story on such a feed the
        // source's entire brand list, which would have tagged a Norev 1:18 announcement
        // as news about Mini GT, Tomica and Hot Wheels at once.
        const brandList = s.brands.length === 1 ? s.brands : named;
        if (!brandList.length && !numbers.length) continue;

        const category = classify(title);
        items.push({
          headline: title,
          summary: ownSummary({ brands: brandList, numbers, published, source: s.name }),
          // AN ITEM THIS PROGRAM COULD NOT CLASSIFY IS NOT FILED AS A RELEASE. The first
          // version put "Adderly Fong's story is to be continued" on file as a new
          // release and marked it draft, which is a guess wearing a warning label. The
          // honest bucket for a story about the maker that is not a release is `brand`.
          // Every item, classified or not, is held as a draft for review.
          category: category ?? 'brand',
          status: 'draft',
          brands: brandList,
          car_numbers: numbers,
          published_on: published,
          release_precision: 'tbc',
          region: s.region,
          image_url: imageOf(block),
          source_key: s.key,
          source_name: s.name,
          source_url: link,
        });
      }

      if (items.length) {
        const { error } = await supa.rpc('ingest_news', { run_id: runId, payload: items });
        if (error) errors.push({ source: s.key, why: error.message });
      }
      await supa.rpc('news_source_result', { src_key: s.key, succeeded: true, err: null });
      succeeded++;
    }

    await supa.rpc('refresh_event_status');
  } catch (e) {
    errors.push({ why: String(e).slice(0, 300) });
  }

  await supa.from('news_runs').update({
    sources_checked: checked, sources_succeeded: succeeded, sources_failed: failed,
  }).eq('id', runId);
  await supa.rpc('news_run_finish', { run_id: runId, ran_ok: failed === 0, run_errors: errors });

  return new Response(JSON.stringify({ run: runId, checked, succeeded, failed, errors }), {
    headers: { 'content-type': 'application/json' },
  });
});
