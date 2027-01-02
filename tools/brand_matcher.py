"""Brand-scoped shop matching for the daily shop price read (LD-109, 15 December 2026).

refresh_prices.py recognises Mini GT numbers, exact catalogue SKUs and seeded codes. The other
brands print their own numbers, and shops put their own prefix in front (SPA 64S262, NV-310940,
GL-HB-30495, MIN 155 742651, TLV-217A, HYY90). This module finds those numbers and checks them
against the catalogue. Standard library only; reads builder/src/shelf.json for titles and scales.

A listing is matched only when ALL of these hold:
  1. the shop's brand (vendor, type, tags, title) is one of ENABLED;
  2. one SKU or title code, once the shop prefix is stripped, is exactly a catalogue key of
     that same brand (Hot Wheels: the Mattel code after HWyy-);
  3. it names exactly one catalogue car (Hot Wheels may use the year in the title);
  4. the scale in the title does not contradict the catalogue scale;
  5. the title and the catalogue title share enough words (0.4 of the shorter one);
  6. the title, tags and variants do not say damaged, creased, B-stock, pre-owned, pack or set.
Anything else is "doubtful" or "held back" and is never written. Nothing is guessed, and no
listing is dropped for its price. Products the existing rules already matched are left alone,
and so are codes the existing rules already hold, so no existing price can change.

Switch off with the environment variable BRAND_MATCHER=off (the hook then does nothing).
"""
import collections
import json
import os
import re

ENABLED = ("Greenlight", "TLV", "Hot Wheels", "Spark", "Minichamps", "Norev", "Mini GT")   # Tomica stays off
MIN_OVERLAP = 0.4
MAX_VARIANTS = 6

# ---- the shop's brand --------------------------------------------------------------
PATS = [
 ('TLV', r'tomica limited vintage|\btlv\b|\blv-[nu]?\d|limited vintage'),
 ('Tomica', r'tomica|トミカ'),
 ('Mini GT', r'mini ?gt|\bmgt\d|kaido ?house|\bkhmg'),
 ('Hot Wheels', r'hot ?wheels|\bhw\b'),
 ('Matchbox', r'matchbox'),
 ('Greenlight', r'green ?light'),
 ('Spark', r'\bspark\b'),
 ('Minichamps', r'minichamps|mini champs|paul.?s model art|maxichamps'),
 ('Norev', r'\bnorev\b'),
 ('Tarmac Works', r'tarmac'),
 ('Inno64', r'inno ?(64|models)'),
 ('Pop Race', r'pop ?race|\bpr64'),
 ('Para64', r'para ?64|paragon'),
 ('Hobby Japan', r'hobby japan'),
 ('M2 Machines', r'm2 machines'),
 ('Johnny Lightning', r'johnny lightning'),
 ('Auto World', r'auto ?world'),
 ('Majorette', r'majorette'),
 ('Schuco', r'schuco'),
 ('Solido', r'solido'),
 ('Bburago', r'bburago|burago'),
 ('Maisto', r'maisto'),
 ('Welly', r'welly'),
 ('IXO', r'\bixo\b'),
 ('Oxford', r'oxford'),
 ('Corgi', r'corgi'),
 ('Ignition Model', r'ignition'),
 ('Kyosho', r'kyosho'),
 ('BBR', r'\bbbr\b'),
 ('American Diorama', r'american diorama'),
 ('TSM', r'\btsm\b|true scale'),
 ('Jada', r'\bjada\b'),
 ('Motor Max', r'motor ?max'),
 ('Time Micro', r'time ?micro'),
 ('GT Spirit', r'gt ?spirit'),
 ('Era Car', r'era car'),
 ('MotorHelix', r'motor ?helix'),
 ('AUTOart', r'autoart'),
 ('Looksmart', r'looksmart'),
 ('Matrix', r'\bmatrix\b'),
 ('Altaya', r'altaya'),
]
PATS = [(g, re.compile(p, re.I)) for g, p in PATS]
MAKER_VENDORS = ("takara tomy", "tomytec", "mattel")


def _group_of_text(t):
    for g, p in PATS:
        if p.search(t):
            return g
    return None


def _tags(p):
    t = p.get("tags") or []
    return [x.strip() for x in t.split(",")] if isinstance(t, str) else list(t)


def product_brand(p):
    v = (p.get("vendor") or "").strip()
    g = _group_of_text(v)
    if g in (None, "TSM") or v.lower() in MAKER_VENDORS:
        rest = " | ".join([p.get("product_type") or "", " ".join(_tags(p)), p.get("title") or ""])
        g2 = _group_of_text(rest)
        if v.lower() in ("takara tomy", "tomytec") and g2 not in ("TLV", "Tomica"):
            return "other"
        if v.lower() == "mattel" and g2 is None:
            return "other"
        return g2 or g or "other"
    return g


def catalogue_group(b):
    l = (b or "").lower()
    if l.startswith("tomica limited vintage"):
        return "TLV"
    if "tomica" in l:
        return "Tomica"
    if l == "mainline" or l.startswith("hot wheels"):
        return "Hot Wheels"
    if l.startswith("minichamps") or l == "maxichamps":
        return "Minichamps"
    if l.startswith("mini gt") or "kaido" in l:
        return "Mini GT"
    return _group_of_text(b or "") or (b or "")


# ---- helpers -----------------------------------------------------------------------
STOP = set("the a an and of with in on at to by for x no scale diecast die cast model car cars series version edition limited special pre order preorder new resin rhd lhd lh rh ver".split())
BRANDW = set("spark minichamps norev greenlight tomica limited vintage neo tomytec takara tomy hot wheels mini gt".split())
CONDITION = re.compile(r"creased|damag|b-?stock|\bloose\b|pre-?owned|\bused\b|opened|dented|no box|blister protector|protector|second ?hand|imperfect|faulty", re.I)
MULTI = re.compile(r"\b(\d+\s?-?pack|set of|case\b|bundle|combo|assort)", re.I)


def nk(s):
    return re.sub(r"[^A-Z0-9]", "", (s or "").upper())


def _toks(s):
    s = re.sub(r"[^a-z0-9]+", " ", (s or "").lower().replace("é", "e").replace("è", "e").replace("ö", "o").replace("ü", "u"))
    return {t for t in s.split() if t not in STOP and t not in BRANDW and not re.fullmatch(r"1\d{1,2}|\d{1}", t) and len(t) > 1}


def overlap(a, b):
    A, B = _toks(a), _toks(b)
    if not A or not B:
        return None
    return len(A & B) / min(len(A), len(B))


def scale_of(text):
    m = re.search(r"\b1\s?[:/]\s?(\d{1,3})\b", text or "")
    return int(m.group(1)) if m else None


def cat_scale(s):
    m = re.match(r"1:(\d+)", s or "")
    return int(m.group(1)) if m else None


def decode_shelf(path):
    """builder/src/shelf.json is columnar and sparse: -> list of row dicts."""
    s = json.load(open(path, encoding="utf-8"))
    n = s["n"]
    rows = [dict() for _ in range(n)]
    for k, col in s["c"].items():
        d = col.get("d")
        v = col["v"]
        if "x" in col:
            for i, val in zip(col["x"], v):
                rows[i][k] = d[val] if d is not None and isinstance(val, int) else val
        else:
            miss = set(col.get("m", ()))
            for i in range(n):
                if i not in miss:
                    val = v[i]
                    rows[i][k] = d[val] if d is not None and isinstance(val, int) else val
    return rows


class Matcher:
    def __init__(self, rows, catalogue_keys=(), renamed=None):
        self.cat = {}
        for r in rows:
            self.cat[r["n"]] = dict(group=catalogue_group(r.get("br")), title=r.get("t") or "",
                                    scale=r.get("sc") or r.get("scr") or "", yr=r.get("yr"))
        for k in catalogue_keys:
            if k in (renamed or {}):
                continue
            self.cat.setdefault(k, dict(group="?", title="", scale="", yr=None))
        self.index = {g: collections.defaultdict(list) for g in ENABLED}
        self.renamed = {o: n for o, n in (renamed or {}).items() if o not in self.cat and n in self.cat}
        for o, n in self.renamed.items():          # shops print the number a car had before we renamed it
            self.cat[o] = self.cat[n]
        self.hwcode = collections.defaultdict(list)
        self.gl_base = collections.defaultdict(list)
        for k, i in self.cat.items():
            g = i["group"]
            if g in self.index:
                self.index[g][nk(k)].append(k)
            if g == "Hot Wheels":
                m = re.match(r"^HW\d{2}-(.+)$", k)
                if m:
                    self.hwcode[nk(m.group(1))].append(k)
            if g == "Greenlight":
                self.gl_base[k.split("-")[0]].append(k)

    # -- candidate codes ----------------------------------------------------------
    @staticmethod
    def candidates(p):
        out = []
        for v in p.get("variants") or []:
            s = (v.get("sku") or "").upper().strip()
            if not s:
                continue
            parts = [x for x in re.split(r"[-_ /]+", s) if x]
            forms = {s, "".join(parts)}
            for i in range(1, min(len(parts), 4)):          # drop a shop prefix: SPA 64S262, NV-310940, GL-HB-30495
                forms.add("-".join(parts[i:]))
                forms.add("".join(parts[i:]))
            forms.update(parts)
            if re.match(r"^[A-Z]{2,5}\d", s):
                forms.add(re.sub(r"^[A-Z]{2,5}(?=\d)", "", s))
            if s.startswith("TLV-"):
                forms.add("LV-" + s[4:])
            out.extend(("sku", f) for f in forms)
        t = (p.get("title") or "").upper()
        for m in re.finditer(r"[A-Z0-9][A-Z0-9\-\.]{3,}", t):
            out.append(("title", m.group(0)))
        for m in re.finditer(r"\b(\d{3})\s(\d{6})\b", t):
            out.append(("title", m.group(1) + m.group(2)))
        for m in re.finditer(r"\b(LV)[\s-]?(N?\d{1,3}[A-Z]?)\b", t):
            out.append(("title", "LV-" + m.group(2)))
        return out

    def _found(self, p, group):
        found = {}
        for src, c in self.candidates(p):
            n = nk(c)
            if len(n) < 5:
                continue
            if group == "Hot Wheels":
                ks = self.hwcode.get(n, []) if re.fullmatch(r"[A-Z]{1,3}\d{2,3}[A-Z]?|[A-Z]\d{4}|\d{5}", n) else []
            else:
                ks = self.index[group].get(n, [])
            for k in ks:
                found.setdefault(k, (src, c))
        for k in [k for k in found if self.renamed.get(k) in found]:
            del found[k]                           # the same car under both numbers is one car
        return found

    def _greenlight_base(self, p):
        found = {}
        for src, c in self.candidates(p):
            n = nk(c)
            if re.fullmatch(r"\d{5}", n) and n not in self.index["Greenlight"]:
                for k in self.gl_base.get(n, []):
                    found.setdefault(k, (src, c))
        return found

    def _minigt_number(self, p):
        """'No.853' or '#853' in a Mini GT title: the printed number, checked against the catalogue title."""
        title = p.get("title") or ""
        found = {}
        for m in re.finditer(r"(?:\bno\.?\s?|#)(\d{1,4})\b", title, re.I):
            n = int(m.group(1))
            k = "MGT%05d" % n
            if k in self.cat and self.cat[k]["group"] == "Mini GT":
                found.setdefault(k, ("title number", m.group(0)))
            if re.search(r"kaido", title + " " + (p.get("vendor") or ""), re.I):
                k = "KHMG%03d" % n
                if k in self.cat:
                    found.setdefault(k, ("title number", m.group(0)))
        return found

    # -- one product --------------------------------------------------------------
    def classify(self, p):
        """-> dict(status, reason, keys, brand, hold). status: confident, doubtful or none."""
        g = product_brand(p)
        res = dict(status="none", reason="", keys=[], brand=g, hold="")
        if g not in ENABLED:
            return res
        title = p.get("title") or ""
        found = self._found(p, g)
        keys, status, reason = sorted(found), "none", ""
        if keys:
            status, reason, keys = self._judge(p, g, found, keys)
        if status == "none" and g == "Greenlight":
            f2 = self._greenlight_base(p)
            if f2:
                status, reason, keys = "doubtful", "base number only; the catalogue has several lettered versions", sorted(f2)
        if status == "none" and g == "Mini GT":
            f2 = self._minigt_number(p)
            if f2:
                k = sorted(f2)[0]
                ov = overlap(title, self.cat[k]["title"])
                if len(f2) == 1 and ov is not None and ov >= 0.45:
                    status, reason, keys = "confident", "printed number %s and name agree (%.2f)" % (f2[k][1], ov), [k]
                else:
                    status, reason, keys = "doubtful", "printed number found, name overlap %s" % ("n/a" if ov is None else "%.2f" % ov), sorted(f2)
        if status == "confident":
            ov = overlap(title, self.cat[keys[0]]["title"])
            if ov is None or ov < MIN_OVERLAP:
                status, reason = "doubtful", "code matches but the name agreement is low or the catalogue has no title (%s)" % reason
        if status == "confident":
            if len(p.get("variants") or []) > MAX_VARIANTS:
                status, reason = "doubtful", "more than %d variants on one product" % MAX_VARIANTS
        if status == "confident":
            blob = " ".join([title, " ".join(_tags(p)), p.get("product_type") or "", " ".join((v.get("title") or "") + " " + (v.get("option1") or "") for v in (p.get("variants") or []))])
            if CONDITION.search(blob):
                res["hold"] = "condition wording"
            elif MULTI.search(title):
                res["hold"] = "pack or set wording"
        res.update(status=status, reason=reason, keys=keys)
        return res

    def _judge(self, p, g, found, keys):
        title = p.get("title") or ""
        if len(keys) > 1:
            if g == "Hot Wheels":
                ym = set(re.findall(r"\b(20\d\d|19\d\d)\b", title))
                ks = [k for k in keys if ("20" + k[2:4] in ym or "19" + k[2:4] in ym)]
                if len(ks) == 1:
                    keys = ks
                else:
                    return "doubtful", "one code, several catalogue years or cars", keys
            else:
                return "doubtful", "one code, several catalogue cars", keys
        k = keys[0]
        info = self.cat[k]
        src, c = found[k]
        sc_shop = scale_of(title + " " + (p.get("product_type") or ""))
        sc_cat = cat_scale(info["scale"])
        if sc_shop and sc_cat and abs(sc_shop - sc_cat) > 3:
            return "doubtful", "scale differs (shop 1:%d, catalogue 1:%d)" % (sc_shop, sc_cat), [k]
        if src == "title" and len(nk(c)) < 6 and g not in ("Hot Wheels", "TLV"):
            return "doubtful", "short code seen only in the title", [k]
        return "confident", "%s %s" % (src, c), [k]


# ---- the hook called by refresh_prices.py -----------------------------------------------
_M = {}
REPORT = []        # one dict per product the module judged, for the dry-run report
STATS = {}         # shop -> counts


def _renamed():
    try:
        import retired_codes
        return retired_codes.read_map()
    except Exception as e:
        print("brand matcher: old numbers not looked for (%s)" % e)
        return {}


def _matcher():
    if "m" in _M:
        return _M["m"]
    m = None
    if os.environ.get("BRAND_MATCHER", "on").lower() != "off":
        path = os.environ.get("BRAND_MATCHER_SHELF") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "builder", "src", "shelf.json")
        try:
            m = Matcher(decode_shelf(path), _M.get("keys", ()), _renamed())
        except Exception as e:                      # no shelf, bad file: behave as before
            print("brand matcher OFF (%s)" % e)
    _M["m"] = m
    return m


def _price(rec):
    live = [v[1] for v in rec[2] if v[2] and v[1] and v[1] > 0]
    return min(live) if live and not rec[1] else None


def apply(shop, products, catalogue, by_handle, by_sku, by_token, single):
    """Add brand matches to by_sku (code -> rec when single, else code -> [rec, ...]).
    Touches nothing the existing rules already matched. Returns the number of codes added."""
    if "keys" not in _M:
        _M["keys"] = catalogue
    m = _matcher()
    if m is None:
        return 0
    existing_codes = set(by_sku) | set(by_token)
    matched_handles = set()
    for v in list(by_sku.values()) + list(by_token.values()):
        for r in (v if isinstance(v, list) else [v]):
            matched_handles.add(r[0])
    add = collections.defaultdict(list)
    n_conf = n_doubt = n_held = 0
    for p in products:
        res = m.classify(p)
        if res["status"] == "none":
            continue
        h = p.get("handle") or ""
        rec = by_handle.get(h)
        row = dict(shop=shop, handle=h, title=(p.get("title") or "")[:110], brand=res["brand"], status=res["status"],
                   reason=res["reason"], keys=";".join(res["keys"]), hold=res["hold"], already=h in matched_handles)
        REPORT.append(row)
        if rec is None or h in matched_handles:
            continue
        if res["status"] != "confident":
            n_doubt += 1
            continue
        if res["hold"]:
            n_held += 1
            continue
        k = res["keys"][0]
        if k in existing_codes or k not in catalogue:
            continue
        add[k].append(rec)
        n_conf += 1
    for k, recs in add.items():
        if single:
            by_sku[k] = min(recs, key=lambda r: (_price(r) is None, _price(r) or 0))
        else:
            by_sku[k] = recs
    STATS[shop] = dict(codes=len(add), products=n_conf, doubtful=n_doubt, held=n_held)
    print("  brand matcher %-22s +%4d codes from %4d listings | doubtful %4d, held back %3d (not written)" % (shop, len(add), n_conf, n_doubt, n_held))
    return len(add)
