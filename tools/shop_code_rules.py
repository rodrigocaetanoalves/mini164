"""Ties shop listings that the exact match misses, by reading the maker's code the way shops write it (28 Dec 2026).

refresh_prices.py ties a listing when its SKU is exactly a catalogue code; brand_matcher.py adds seven makers.
Many shops write the same code another way. This module runs after both, looks only at listings they did not
place, and offers only cars the shop has no row for, so a listing or a car already matched never changes
(one exception, the numbers two makers share, below).

The rules (the letter is kept with every car tied):
  C  hyphens, spaces and letter case      "t64g 047 84roc05"  is T64G-047-84ROC05
  B  an old number of ours (CAT_ALIAS)
  D  the shop's letters before the code   "OXF76FE005"        is 76FE005
  I  the shop's own spelling of a maker   "SPK8454"           is S8454 (table REWRITE below)
  E  the code is in the title only
  P  the maker's bare number, for a row that carries our letters   "Herpa 020190"   is HER-020190
     (tools/maker_letters.json says which letters belong to which maker; the number alone never decides, see 2)
     (tools/printed_numbers.csv, when it is there, gives the printed number of a row and wins over the worked-out one)

Numbers that two makers share (29 Dec 2026). 73601 is an AUTOart Jaguar and MOTORMAX-73601 a Motor Max car. When
the exact match puts a listing on the first and the listing names the maker of the second and not of the first,
the exact match gives way (give_way below) and the price saved on the wrong row is let go. A listing that names
neither maker stays where the exact match put it. Several rows of one maker with the same bare number (Majorette
assortments) are tied only when the name fits exactly one of them.

A listing is tied only when ALL of these hold, otherwise nothing is written:
  1. every code read from the listing, by every rule together, leads to one single catalogue car;
  2. the listing names that car's maker, and its vendor field does not name another maker;
  3. the scale agrees, when the shop states one;
  4. the names agree (half of the shorter name's words, or the marque and one more word), not counting the
     maker's name or the code itself;
  5. race number, colour, version (GT3, SRT) and year do not contradict the catalogue title;
  6. it is one car for sale: one variant, no set, pack, case, kit, part or condition wording, and the
     catalogue row is not a set;
  7. a barcode on the listing does not belong to another car.
A code found only in a description, and a match by name alone, are never used.

Which rule tied which car is saved under "rules" in p/shop_titles.json. Those cars are judged again on every
read, so a tie that stops holding goes away by itself. SHOP_CODE_RULES=off switches the module off: each shop's
rule-made rows then leave prices.json at that shop's next read. Standard library only, no network.
"""
import collections
import csv
import html
import json
import os
import re
import unicodedata

import brand_matcher as bm

# Not used for these shops. Model Car Planet resells RM Toys' stock at 2.5 times RM Toys' number (28 Dec 2026).
# House of Diecast Cars shows a flat 3,000 or 100 dollars on many cars, which reads as a placeholder, not a price.
SKIP_SHOPS = {"Model Car Planet", "House of Diecast Cars"}
RULES = ("C", "B", "D", "I", "E", "P")

# ---- text --------------------------------------------------------------------------
STOP = set("the a an and of with in on at to by for from no scale diecast die cast model models car cars series version "
           "edition limited special new resin rhd lhd lh rh ver de la le du con et und mit scala echelle escala miniature "
           "modellino auto voiture coche pre order preorder".split())


def fold(s):
    return unicodedata.normalize("NFKD", html.unescape(s or "")).encode("ascii", "ignore").decode().lower()


def nk(s):
    return re.sub(r"[^A-Z0-9]", "", (s or "").upper())


def words(s):
    return {t for t in re.sub(r"[^a-z0-9]+", " ", fold(s)).split()
            if t not in STOP and len(t) > 1 and not re.fullmatch(r"1\d{1,2}|\d", t)}


SCALE = re.compile(r"(?<![\d.])1\s?[:/]\s?(\d{1,3})(?![\d/])")


def scales(text):
    return {int(x) for x in SCALE.findall(html.unescape(text or "")) if 5 <= int(x) <= 220}


def same_scale(a, b):
    # shops round these: a 1:62 or 1:66 car is sold as 1:64, a 1:42 as 1:43
    return a == b or any(a in g and b in g for g in ((60, 61, 62, 63, 64, 65, 66), (42, 43)))


# ---- makers ------------------------------------------------------------------------
# catalogue maker -> how shops write it (whole words). A maker not here is looked for by its own name.
MAKER_WORDS = {
    "Hot Wheels": r"hot ?wheels|mattel", "Tomica": r"tomica|takara|tomytec|tlv", "Mini GT": r"mini ?gt|tsm|true ?scale",
    "Kaido House": r"kaido", "TSM": r"tsm|true ?scale", "TSM Model": r"tsm|true ?scale", "TopSpeed": r"top ?speed|tsm|true ?scale",
    "IXO Models": r"ixo", "KK Scale": r"kk ?scale|kkdc|kk ?models", "Inno64": r"inno ?(?:64|models)?", "Oxford Diecast": r"oxford",
    "Otto Mobile": r"otto(?: ?mobile| ?models)?", "Bburago": r"b?burago", "BBR": r"bbr(?: models)?", "Hobby Japan": r"hobby ?japan|hj64|hjd",
    "Lionel Racing": r"lionel", "PARA64": r"para ?64|paragon", "Tarmac Works": r"tarmac", "Matrix Scale Models": r"matrix",
    "Cult Models": r"cult", "Model Car Group": r"mcg|model ?car ?group", "LCD Models": r"lcd", "Ignition Model": r"ignition",
    "MR Collection": r"mr ?(?:collection|models)", "Diecast Masters": r"diecast ?masters?", "M2 Machines": r"m2 ?machines|castline",
    "Minichamps": r"mini ?champs|maxi ?champs|pauls? ?model ?art", "Maxichamps": r"mini ?champs|maxi ?champs",
    "Greenlight": r"green ?light", "Looksmart": r"look ?smart", "GP Replicas": r"gp ?replicas", "Tecnomodel": r"tecno ?model",
    "Motor Max": r"motor ?max", "Sun Star": r"sun ?star", "GT Spirit": r"gt ?spirit", "Auto World": r"auto ?world",
    "WSI": r"wsi(?: models)?", "IST Models": r"ist(?: models)?", "IMC Models": r"imc(?: models)?", "ATS Model": r"ats(?: models?)?",
    "CM Model": r"cm ?models?", "Mattel": r"mattel", "Corgi": r"corgi|vanguards", "Schuco": r"schuco", "ACME": r"acme",
}
# too plain a word to prove who made the car
UNPROVABLE = {"Magazine Model", "Shadow", "Other", "Model 1", "One Model", "Mysterious", "Cool Car", "Works Model", "ModelModel",
              "D Model", "The Laboratory", "Error 404", "Premium Collectibles", "Mainline", "Decode", "Flame", "Mortal", "RAF",
              "Star Model", "GT Autos", "Make Up", "Tiny City"}
# one company, or one box under two names: a vendor naming one does not rule out the other
FAMILY = [{"Mini GT", "Kaido House", "TSM", "TSM Model", "TopSpeed"}, {"Minichamps", "Maxichamps"}, {"Hot Wheels", "Mattel", "Mattel Creations"},
          {"IXO Models", "Premium X", "WhiteBox", "IST Models"}, {"Tomica", "Tomica Limited Vintage", "Tomica Limited Vintage NEO"},
          {"Bburago", "Maisto"}, {"Sun Star", "Vitesse"}]


def maker_name(row):
    b = (row.get("bs") or [None])[0] or row.get("br") or ""
    return re.sub(r"\s1/\d+.*$", "", b).strip()


def maker_pattern(m):
    if m in UNPROVABLE or not m:
        return None
    p = MAKER_WORDS.get(m) or r"[\s\-]?".join(re.escape(w) for w in re.findall(r"[a-z0-9]+", fold(m).replace("'", "")))
    return re.compile(r"(?<![a-z0-9])(?:%s)(?![a-z0-9])" % p)


# ---- rule I: maker, the shop's spelling, our spelling --------------------------------------
REWRITE = [
    ("IXO Models", r"(?:IXO)?((?:CLC|GTM|MOC|RAM|RAC|TR|LMM|LM|CAC|SPRC|FER|TRU|BUS|LEGT)\d+[A-Z]*\d*?)(?:22)?", ["{0}22", "{0}"]),
    ("Otto Mobile", r"(?:OTTO?|OTM|OT)G?(\d{3,4}[A-Z]?)", ["OT{0}", "G{0}"]),
    ("Solido", r"(?:SOL|SOLIDO|SLD|S)?S?(\d{7})", ["S{0}"]),
    ("Matrix Scale Models", r"MTX(\d{8})", ["MX{0}"]),
    ("KK Scale", r"(?:KK|KKS|KKDC|KKSDC|KKSCALE)(\d{6}[A-Z]?)", ["KKDC{0}"]),
    ("GT Spirit", r"(?:GTS|GT|GTSPIRIT)(\d{3,4}[A-Z]?)", ["GT{0}"]),
    ("Tecnomodel", r"TEC(\d{5}[A-Z]?)", ["TM{0}", "TMD{0}"]),
    ("Spark", r"(?:SPK|SPA|SP|SPARK)(\d{4})", ["S{0}"]),
    ("Spark", r"(?:SPK|SPA|SPARK)(18|12|43|64|87)(\d{3})", ["{0}S{1}"]),
    ("PARA64", r"(?:PAR|PARA|PARA64|PA|P)(\d{5})", ["PA{0}"]),
    ("Kyosho", r"(?:KYO|KYS|K|KS|KSR)S?(\d{4,5}[A-Z]{0,3}\d?)", ["KS{0}", "KYO{0}", "{0}"]),
    ("Minichamps", r"(?:MIN|MC|PMA|MINI|MINICHAMPS)(\d{9})", ["{0}"]),
    ("Norev", r"(?:NOR|NV|NOREV|NRV)(\d{6})", ["{0}"]),
    ("GP Replicas", r"GPR?(\d{2,5}[A-Z])", ["GPR{0}"]),
    ("Looksmart", r"(?:LOO|LOOK|LOOKSMART)?LS(.+)", ["LS{0}"]),
    ("Oxford Diecast", r"(?:OXF|OXD|OX)(.+)", ["{0}"]),
    ("Greenlight", r"(?:GL|GRL|GLHB|GREEN|GREENLIGHT)(\d{5}[A-F]?)", ["{0}"]),
    ("Cult Models", r"(?:CUL|CULT)?CML(\d{3})(\d)", ["CML{0}{1}"]),
]
REWRITE = [(m, re.compile(p), f) for m, p, f in REWRITE]

# ---- guards ------------------------------------------------------------------------
_COL = {"red": "red rosso rouge rot rojo rosu vermelho", "blue": "blue blu bleu blau azul albastru", "green": "green verde vert grun",
        "yellow": "yellow giallo jaune gelb amarillo amarelo galben", "white": "white bianco blanc weiss blanco branco",
        "black": "black nero noir schwarz negro preto negru", "silver": "silver argento argent silber plata prata argintiu",
        "grey": "grey gray grigio gris grau cinza gri", "orange": "orange arancio naranja laranja portocaliu",
        "purple": "purple viola violet lila morado roxo mov", "pink": "pink rosa", "brown": "brown marrone marron braun maro", "gold": "gold"}
COLOUR = {w: c for c, ws in _COL.items() for w in ws.split()}
# two people name the same paint differently within these pairs only
NEAR = [{"silver", "grey"}, {"orange", "red"}, {"gold", "yellow"}, {"gold", "brown"}, {"pink", "purple"}, {"purple", "blue"},
        {"white", "silver"}, {"brown", "red"}, {"black", "grey"}]
NOT_A_CAR = re.compile(r"\b(?:kit|kits|trans ?kit|bausatz|decals?|sticker|poster|key ?(?:ring|chain)|t-?shirt|hoodie|mug|book|magazine|wheel set|"
                       r"wheels? and tyres?|display|showcase|empty|parts?|figures?|figurines?|diorama|puzzle|slot|scalextric|"
                       r"photo-?etch|acrylic|protector|x ?\d+ ?(?:pcs|pieces))\b")
MANY = re.compile(r"\b(?:\d+\s?-?(?:car|piece|pc)s?\b|sets?|packs?|coffret|cofanetto|lot of|job lot|carton|box of|x\s?12|x\s?6|assorted|random)\b")
# a listing of two cars sold together: never a price for one car's row
TWO_CAR = re.compile(r"\b(?:team transport|ramp truck|car transporter|twin pack|two[- ]car|2[- ]cars?|2[- ]packs?)\b")

# wording the older condition list does not know, seen on tied listings: "(Blister Cracked)", "(Wavy Card)"
WORN = re.compile(r"\b(?:crack(?:ed)?|wavy|warped|bent|torn|tear|crushed|soft corners?|scratch(?:ed|es)?|yellowed|unsealed|unboxed|repack(?:ed)?|"
                  r"custom ?made|refurb\w*|missing|broken|display model|ex-?display|previously displayed|without box|unpunched ?damage|tatty|b-?ware|card curved|curved card|card marked|marked card|(?:poor|incorrect) box|perspex only|trailer only)\b")
# a car of one of these versions is not a car of another
VERSION = re.compile(r"\b(?:gt[1-5]|srt|sxt|svj|svr|sv|sto|rs[2-7]|m[2-8]|f[48]0|lmp[12]|rally[1-5])\b")


def colours(s):
    return {COLOUR[w] for w in re.split(r"[^a-z]+", fold(s)) if w in COLOUR}


def race_numbers(s):
    s = fold((s or "").replace("º", "o").replace("°", "o"))
    return {a.lstrip("0") or "0" for a in re.findall(r"(?:#\s?|\bno\.?\s?|\bn[o.]\.?\s?)(\d{1,3})\b", s)}


def years(s):
    return {int(y) for y in re.findall(r"\b(19[2-9]\d|20[0-2]\d)\b", s or "")}


def clash(shop_title, our_title):
    a, b = race_numbers(shop_title), race_numbers(our_title)
    if a and b and not a & b:
        return "race number"
    a, b = colours(shop_title), colours(our_title)
    if a and b and not a & b and not any(n <= a | b and a & n and b & n for n in NEAR):
        return "colour"
    a, b = set(VERSION.findall(fold(shop_title))), set(VERSION.findall(fold(our_title)))
    if a and b and not a & b:
        return "version"
    a, b = years(shop_title), years(our_title)
    if a and b and min(abs(p - q) for p in a for q in b) > 3:
        return "year"
    return ""


MARQUE_WORDS = {"Volkswagen": ("vw", "volkswagen"), "Mercedes-Benz": ("mercedes", "benz", "amg"),
                "Chevrolet": ("chevrolet", "chevy", "corvette", "camaro"), "Alfa Romeo": ("alfa",), "Aston Martin": ("aston",),
                "Land Rover": ("rover",), "Rolls-Royce": ("rolls",), "Nissan": ("nissan", "skyline", "datsun", "fairlady")}


def strong(n):
    """Long enough, and with a digit, to be a maker's code and not a word or a size."""
    return bool(re.search(r"\d", n)) and (len(n) >= 5 or (len(n) >= 4 and bool(re.search(r"[A-Z]", n))))


TOKEN = re.compile(r"[A-Z0-9][A-Z0-9\-./]*[A-Z0-9]")
NOT_A_CODE = re.compile(r"1[:/\-]?(?:12|18|24|32|43|50|64|72|76|87)|(?:19|20)\d\d")


def title_codes(title):
    t = TOKEN.findall(fold(title).upper())
    out = []
    for i, a in enumerate(t):
        for c in ([a, a + t[i + 1]] if i + 1 < len(t) else [a]):
            if not NOT_A_CODE.fullmatch(c) and strong(nk(c)):
                out.append(nk(c))
    return out


def without_prefix(sku):
    """What is left of a SKU once what the shop put in front is taken off. The part taken off must hold a letter."""
    p = [a for a in re.split(r"[-_ /.()]+", sku) if a]
    out = {"".join(p[i:]) for i in range(1, min(len(p), 5)) if re.search(r"[A-Z]", "".join(p[:i]))}
    m = re.match(r"^[A-Z]{2,6}(\d.*)$", "".join(p))
    if m:
        out.add(m.group(1))
    return out


def bare_number(code, letters):
    """The maker's own number inside one of our codes, without punctuation: HER-020190 -> 020190. "" when the code
    does not start with one of the maker's letters followed by a hyphen or a digit."""
    up = (code or "").upper()
    for a in letters:
        g = re.match(re.escape(a) + r"(-?)(.+)$", up)
        if g and (g.group(1) or g.group(2)[0].isdigit()):
            rest = g.group(2)
            m = re.match(r"(\d{6,})-[A-Z]", rest)          # MAJORETTE-212051031-HONDA-CIVIC: the number, then a name
            b = nk(m.group(1) if m else rest)
            return b if re.search(r"\d", b) else ""
    return ""


def printed_numbers(path):
    """tools/printed_numbers.csv (printed_number,our_number,maker) as our number -> (printed number, maker).
    The number as the maker prints it, for rows that carry our letters. No file, or a bad one: nothing."""
    out = {}
    try:
        with open(path, encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                if (r.get("our_number") or "").strip() and (r.get("printed_number") or "").strip():
                    out[r["our_number"].strip()] = (r["printed_number"].strip(), (r.get("maker") or "").strip())
    except FileNotFoundError:
        pass
    except Exception as ex:
        print("shop code rules: printed numbers not read (%s)" % ex)
        return {}
    return out


class Rules:
    def __init__(self, rows, aliases, barcodes, catalogue, letters=None, printed=None):
        self.cat = {}
        self.bare = collections.defaultdict(set)       # maker's own number, without our letters -> cars
        self.pat = {}
        self.codes = collections.defaultdict(set)      # code without punctuation -> cars
        self.old = collections.defaultdict(set)        # old number without punctuation -> cars
        used = collections.Counter()                   # words of the catalogue titles, to know a car's name from a code
        for r in rows:
            k = r["n"]
            if r.get("hid") or k not in catalogue:
                continue
            m = maker_name(r)
            if m not in self.pat:
                self.pat[m] = maker_pattern(m)
            t = r.get("t") or ""
            sc = bm.cat_scale(r.get("sc") or r.get("scr") or "")
            own = nk(k)
            makers = [re.sub(r"\s1/\d+.*$", "", x).strip() for x in (r.get("bs") or []) if x] or [m]
            self.cat[k] = dict(maker=m, makers=makers, title=t, scale=sc, marque=r.get("m") or "", set=bool(r.get("k")), own=own)
            self.codes[own].add(k)
            b = bare_number(k, (letters or {}).get(m) or ())
            pn = (printed or {}).get(k)                # tools/printed_numbers.csv wins over the worked-out number,
            if pn and fold(pn[1]) == fold(m) and re.search(r"\d", nk(pn[0])):     # for the maker the file names only
                b = nk(pn[0])
            if b and b != own:
                self.cat[k]["bare"] = b
                self.bare[b].add(k)
            hw = re.match(r"^HW\d{2}[A-Z]?-(.+)$", k)
            if hw:
                self.codes[nk(hw.group(1))].add(k)
            for z in {nk(z) for z in re.split(r"[\s()\"/,]+", t)}:
                if len(z) >= 4 and z not in own:
                    used[z] += 1
        self.car_names = set(used)
        for a, k in aliases.items():
            if k in self.cat and strong(nk(a)):
                self.old[nk(a)].add(k)
        self.barcode = {str(b).lstrip("0"): k for b, k in barcodes.items() if k in self.cat}
        for r in rows:
            if r.get("jan") and r["n"] in self.cat:
                self.barcode.setdefault(str(r["jan"]).lstrip("0"), r["n"])
        self.makers = [(m, p) for m, p in self.pat.items() if p]
        self._vendor = {}

    # -- which codes does the listing carry -------------------------------------------------
    def candidates(self, sku, title):
        """car -> the first rule that finds it."""
        found = {}

        def take(rule, n, table):
            if strong(n):
                for k in table.get(n, ()):
                    if rule in "BDEP" and n in self.car_names:
                        continue                        # KPGC110, GR010 and F150 are cars' names as well as codes
                    found.setdefault(k, rule)
        n = nk(sku)
        take("C", n, self.codes)
        take("B", n, self.old)
        for f in without_prefix(sku):
            take("D", f, self.codes)
        tc = title_codes(title)
        for s in [n] + [nk(w) for w in re.findall(r"[A-Z][A-Z0-9\-.]{4,}", (title or "").upper())]:
            for m, p, forms in REWRITE:
                g = p.fullmatch(s)
                for f in forms if g else ():
                    ks = [k for k in self.codes.get(f.format(*g.groups()), ()) if self.cat[k]["maker"] == m]
                    if ks:
                        for k in ks:
                            found.setdefault(k, "I")
                        break
        for c in tc:
            take("E", c, self.codes)
            if len(c) >= 6:
                take("B", c, self.old)
        # rule P last: the maker's bare number, for rows that carry our letters. judge() then asks for the maker.
        for f in [n] + sorted(without_prefix(sku)) + tc:
            take("P", f, self.bare)
        return found

    def _named(self, text):
        t = fold(text).replace("'", "")
        return {m for m, p in self.makers if p.search(t)}

    def vendor_makers(self, v):
        if v not in self._vendor:
            self._vendor[v] = self._named(v)
        return self._vendor[v]

    def maker_ok(self, p, k):
        m = self.cat[k]["maker"]
        pat = self.pat[m]
        if pat is None:
            return False
        kin = set().union({m}, *[f for f in FAMILY if m in f])
        vm = self.vendor_makers(p.get("vendor") or "")
        if vm and not vm & kin:
            return False
        here = fold((p.get("vendor") or "") + " | " + (p.get("title") or "") + " | " + (p.get("product_type") or "")).replace("'", "")
        if pat.search(here):
            return True
        tags = " | ".join(bm._tags(p))
        return bool(pat.search(fold(tags).replace("'", ""))) and not self._named(p.get("title") or "") - kin

    def scale_ok(self, p, k):
        ours = self.cat[k]["scale"]
        if not ours:
            return True
        for text, many in ((p.get("title"), True), (p.get("product_type"), True), (" | ".join(bm._tags(p)), False), (p.get("body_html"), False)):
            s = scales(text)
            if s and (many or len(s) == 1):
                return any(same_scale(a, ours) for a in s)
        return True

    def name_ok(self, title, k, codes=()):
        c = self.cat[k]
        pat = self.pat[c["maker"]]
        t = pat.sub(" ", fold(title).replace("'", ""))
        o = pat.sub(" ", fold(c["marque"] + " " + c["title"]).replace("'", ""))
        drop = {fold(x) for x in codes} | {c["own"].lower(), c.get("bare", "").lower()}
        a, b = words(t) - drop, words(o) - drop
        if not a or not b:
            return False
        n = len(a & b)
        mq = MARQUE_WORDS.get(c["marque"]) or tuple(fold(c["marque"]).split(" ")[:1])
        return n / min(len(a), len(b)) >= 0.5 or (n >= 2 and any(q and q in t for q in mq))

    def makers_named(self, p):
        """Makers named in the listing, including Tiny City, which is too plain to prove a new tie."""
        text = fold((p.get("vendor") or "") + " | " + (p.get("title") or "") + " | " + (p.get("product_type") or "")).replace("'", "")
        found = self._named(text) | self.vendor_makers(p.get("vendor") or "")
        if re.search(r"(?<![a-z0-9])tiny city(?![a-z0-9])", text):
            found.add("Tiny City")
        # Make Up is unprovable for a new tie, but a lettered code of that maker must still see the name
        if re.search(r"(?<![a-z0-9])make up(?![a-z0-9])", text):
            found.add("Make Up")
        return found

    def row_kin(self, k):
        makers = self.cat[k].get("makers") or [self.cat[k]["maker"]]
        kin = set(makers)
        for m in makers:
            for f in FAMILY:
                if m in f:
                    kin |= f
        return kin

    def row_is_multi(self, k):
        """The catalogue row is itself a set, a Team Transport pair, or otherwise more than one car."""
        c = self.cat[k]
        title = c["title"] or ""
        ft = fold(title)
        # a ramp truck can be one vehicle: only the listing side treats that wording as two cars
        return bool(c["set"] or k.startswith("HW-TEAMTRAN") or re.search(r"\bteam transport\b", ft) or MANY.search(ft)
                    or re.search(r"\b(?:twin|double livery|2[- ]pack)\b", ft) or " / " in title)

    def set_on_single(self, p, k):
        """A two-car or Team Transport listing tied to a row that is only one car."""
        if k not in self.cat or self.row_is_multi(k):
            return False
        title = html.unescape(p.get("title") or "")
        blob = fold(title + " | " + (p.get("product_type") or "") + " | " + " | ".join(bm._tags(p)))
        if re.search(r"\b(?:team transport|twin pack|two[- ]car|2[- ]cars?|2[- ]packs?)\b", blob):
            return True
        # a ramp truck or car transporter can be the row itself; release only when our title is not that vehicle
        if re.search(r"\b(?:ramp truck|car transporter)\b", blob):
            return not re.search(r"\b(?:ramp truck|transporter)\b", fold(self.cat[k]["title"]))
        return False

    def model_words(self, title, k):
        """The listing or catalogue words that name the model, without the maker, the marque or the code."""
        c = self.cat[k]
        t = fold(title).replace("'", "")
        for m in c.get("makers") or [c["maker"]]:
            pat = self.pat.get(m) or maker_pattern(m)
            if pat:
                t = pat.sub(" ", t)
        # C-X75 is CX75, and 200 D is 200D; do not glue the marque onto the model
        t = re.sub(r"(?<=[a-z0-9])-(?=[a-z0-9])", "", t)
        t = re.sub(r"\b(\d{2,4})\s+([a-z])\b", r"\1\2", t)
        t = re.sub(r"\b([a-z]*\d+[a-z0-9]*)\s+([a-z])\b", r"\1\2", t)
        t = re.sub(r"\b([a-z]{1,3})\s+(\d{2,4}[a-z]{0,3})\b", r"\1\2", t)
        drop = {c["own"].lower(), c.get("bare", "").lower()} | set(COLOUR)
        # drop only the marque's own name, not a model nickname kept in MARQUE_WORDS (Camaro, Skyline)
        marque = fold(c["marque"]).replace("-", " ")
        drop |= {w for w in marque.split() if w}
        drop.add(marque.replace(" ", ""))
        return words(t) - drop

    def names_marque(self, title, k):
        mq = MARQUE_WORDS.get(self.cat[k]["marque"]) or tuple(fold(self.cat[k]["marque"]).split(" ")[:1])
        t = fold(title)
        return any(q and re.search(r"(?<![a-z0-9])%s(?![a-z0-9])" % re.escape(q), t) for q in mq)

    def model_mismatch(self, p, k):
        """The listing names our marque, both titles name a model, and those names share no word.
        A listing that names no maker and not our marque stays: the number may still be our car."""
        if k not in self.cat or not self.names_marque(p.get("title") or "", k):
            return False
        a, b = self.model_words(p.get("title") or "", k), self.model_words(self.cat[k]["title"], k)
        # M5, 620 and T1 are model names too: a shared one means the same car
        if not a or not b or a & b:
            return False
        # a Japanese catalogue title has no Latin model word to compare, so the number match stays
        strong = lambda ws: {w for w in ws if len(w) >= 3 and re.search(r"[a-z]", w)}
        a, b = strong(a), strong(b)
        if not a or not b:
            return False
        # R50 is GT-R50, and 4Runner is 4 Runner: one model token inside the other is the same car
        return not any(x in y or y in x for x in a for y in b)

    def lettered_wrong_maker(self, p, k):
        """A code with letters whose listing names another maker and not ours."""
        if re.fullmatch(r"[\d\-. /]+", k) or k not in self.cat:
            return False
        # a maker too plain to prove (Shadow, Model 1, Magazine Model) cannot be checked this way
        if self.pat.get(self.cat[k]["maker"]) is None:
            return False
        named = self.makers_named(p)
        kin = self.row_kin(k)
        if self.cat[k]["maker"] == "Tarmac Works":
            kin |= {"J-Collection", "J Collection", "Minichamps", "Kyosho", "Ignition Model", "Schuco", "American Diorama"}
        if named & kin:
            return False
        return bool({m for m in named - kin if m not in UNPROVABLE})

    def another_car(self, p, k):
        """A number-only code whose listing names another maker and not ours, and is not our car by name or scale."""
        if not re.fullmatch(r"[\d\-. /]+", k):
            return False
        c = self.cat[k]
        kin = set().union({c["maker"]}, *[f for f in FAMILY if c["maker"] in f])
        title = p.get("title") or ""
        if not (self._named(title) | self.vendor_makers(p.get("vendor") or "")) - kin:
            return False
        fits = self.pat[c["maker"]] is None or self.name_ok(title, k)
        return not (fits and not clash(title, c["title"]) and self.scale_ok(p, k))

    def let_go(self, p, k):
        """An exact or saved tie that the rules refuse: another maker, a set on a single car, or another model."""
        if not p or k not in self.cat:
            return False
        if self.set_on_single(p, k) or self.model_mismatch(p, k) or self.lettered_wrong_maker(p, k):
            return True
        return (not self.maker_ok(p, k) and (
            any(self.maker_ok(p, other) for other in self.bare.get(nk(k), set()) - {k}) or self.another_car(p, k)))

    # -- one listing -----------------------------------------------------------------------
    def judge(self, p):
        """-> (car, rule, "") when tied, (None, None, why not) otherwise. why is "" when no code was found."""
        vs = p.get("variants") or []
        title = html.unescape(p.get("title") or "")
        skus = {(v.get("sku") or "").strip().upper() for v in vs} - {""}
        sku = next(iter(sorted(skus)), "")
        found = self.candidates(sku, title)
        if not found:
            return None, None, ""
        found = {k: r for k, r in found.items() if self.maker_ok(p, k)}
        if not found:
            return None, None, "maker"
        found = {k: r for k, r in found.items() if self.scale_ok(p, k)}
        if not found:
            return None, None, "scale"
        if len(found) > 1 and set(found.values()) != {"P"}:
            # a bare number is the last resort: it never takes a listing away from a car another rule found
            # (the catalogue holds some cars twice, 4715F and SS-4715F)
            found = {k: r for k, r in found.items() if r != "P"}
        if len(found) > 1 and set(found.values()) == {"P"} and len({self.cat[k]["bare"] for k in found}) == 1:
            # several rows of one maker share the number (an assortment): only the name may pick one
            # ... and here every word of our title must be in the listing: "Isuzu NPR + Honda S2000" is not our
            # "Isuzu NPR with Mazda RX-7 FD3S", though no other row of the assortment fits better
            named = [k for k in found if self.name_ok(title, k, (sku,)) and not clash(title, self.cat[k]["title"])
                     and words(self.cat[k]["title"]) <= words(title)]
            if len(named) != 1:
                return None, None, "shared number, the name does not pick one"
            found = {named[0]: "P"}
        if len(found) > 1:
            return None, None, "two cars could match"
        k, rule = next(iter(found.items()))
        c = self.cat[k]
        if len(vs) != 1:
            return None, None, "several variants"
        if c["set"]:
            return None, None, "our row is a set"
        if not self.name_ok(title, k, (sku,)):
            return None, None, "name"
        why = clash(title, c["title"])
        if why:
            return None, None, why
        ft, fo = fold(title), fold(c["title"])
        # the SKU too: RM Toys writes FAULTY and LOOSE IN BAG there and nowhere else
        if re.search(r"FAULTY|\bFTY\b|LOOSE|DAMAGE|NO ?BOX|UNBOXED|CHECK CODE|SPARES|\bPOOR|P[ER]+SPEX ONLY|LOOK BOX|INCORRECT BOX|INNER BOX|CHECK BOX", sku) or WORN.search(fold(sku)):
            return None, None, "set, pack or condition wording"
        blob = " ".join([title, " ".join(bm._tags(p)), p.get("product_type") or "", vs[0].get("title") or ""])
        if bm.CONDITION.search(blob) or bm.MULTI.search(title) or MANY.search(ft) or (WORN.search(ft) and not WORN.search(fo)):
            return None, None, "set, pack or condition wording"
        if self.set_on_single(p, k):
            return None, None, "set, pack or condition wording"
        if self.model_mismatch(p, k):
            return None, None, "name"
        if NOT_A_CAR.search(ft + " | " + fold(p.get("product_type"))) and not NOT_A_CAR.search(fo):
            return None, None, "kit, part or other goods"
        if rule == "E" and c["maker"] not in ("Tarmac Works", "GCD", "Mini GT") and re.search(re.escape(c["own"]) + r"[A-Z0-9]{1,3}$", nk(sku)):
            return None, None, "the SKU is a longer code"
        if rule == "P" and re.search(r"\d{6,}-[A-Z]", k) and not words(c["title"]) <= words(title):
            # MAJORETTE-8504103000-ISUZU-NPR-WITH-MAZDA-RX-7-FD3S: an assortment number, the car is in the name only,
            # so every word of our title must be in the listing ("Isuzu NPR + Honda S2000" is another car)
            return None, None, "name"
        if rule == "P" and re.search(re.escape(c["bare"]) + r"[A-Z0-9]{1,3}$", nk(sku)):
            return None, None, "the SKU is a longer code"
        nums = {d.lstrip("0") for d in re.findall(r"(?<!\d)\d{12,14}(?!\d)", " ".join([sku, title, str(vs[0].get("barcode") or ""), p.get("body_html") or ""]))}
        if any(self.barcode.get(d, k) != k for d in nums):
            return None, None, "barcode of another car"
        return k, rule, ""


# ---- the hook called by refresh_prices.py ----------------------------------------------------
_R = {}
GAVE_WAY = []      # (shop, car, handle, had a saved row): exact matches that gave way to the maker named, for the dry run
MADE = {}          # shop -> {car: rule letter}, saved under "rules" in shop_titles.json
REPORT = []        # (shop, handle, car, rule) for every tie, for the dry run
WHY = collections.Counter()


def enabled():
    return os.environ.get("SHOP_CODE_RULES", "on").lower() != "off"


def _rules(catalogue):
    if "r" not in _R:
        _R["r"] = None
        root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
        try:
            rows = bm.decode_shelf(os.environ.get("BRAND_MATCHER_SHELF") or os.path.join(root, "builder", "src", "shelf.json"))
            with open(os.path.join(root, "p", "catalogue-app.extras.json"), encoding="utf-8") as f:
                e = json.load(f)
            try:
                with open(os.path.join(root, "tools", "maker_letters.json"), encoding="utf-8") as f:
                    letters = json.load(f).get("makers") or {}
            except Exception as ex:                   # without the table the bare numbers are simply not tried
                print("shop code rules: no maker letters (%s)" % ex)
                letters = {}
            _R["r"] = Rules(rows, e.get("CAT_ALIAS") or {}, e.get("BARCODES") or {}, catalogue, letters,
                            printed_numbers(os.path.join(root, "tools", "printed_numbers.csv")))
        except Exception as ex:                       # a missing or bad file: the job goes on as before
            print("shop code rules OFF (%s)" % ex)
    return _R["r"]


def load_made(titles_path):
    """{shop: {car: rule}} saved by the last run."""
    try:
        with open(titles_path, encoding="utf-8") as f:
            return json.load(f).get("rules") or {}
    except Exception:
        return {}


def _live_price(rec):
    if rec[1]:
        return None
    live = [v[1] for v in rec[2] if v[2] and v[1] and v[1] > 0]
    return min(live) if live else None


def split_known(shop, known, seed_codes, made):
    """Takes the cars tied by a rule last time out of known (they are judged again). -> {car: url}."""
    return {c: known.pop(c) for c in list(made.get(shop) or {}) if c in known and c not in seed_codes}


def give_way(R, shop, products, known, tables):
    """An exact match on a number that a row with our letters also has: the maker the listing names decides.

    AGR Models lists "MotorMax Chrysler Howler", SKU 73601. 73601 is an AUTOart Jaguar in the catalogue and
    MOTORMAX-73601 is the Motor Max car. When the listing names the maker of the row with letters and does not
    name the maker of the row it landed on, the listing is taken off that row here, in the tables and in known
    (a saved price is found again by its page address, so it has to be let go as well). When the listing names
    neither maker, or both fit, nothing changes.

    The same for a number-only code with no row with letters behind it (29 Dec 2026): AGR Models SKU 188704 is a
    Tomica, our 188704 is a Norev Volvo. The listing is taken off when it names another maker, does not name ours,
    and the name or the scale does not fit our row either. A listing that names no maker we know stays (New Ray
    written with a space, a shop that never prints the maker), and so does the right car filed under another
    maker here (AR Box and Almost Real, Atlas and Oxford): on the lists of 25 Dec those were 411 and 74 good prices.
    -> how many were taken off."""
    where = {p.get("handle") or "": p for p in products}
    seen = {}

    def away(code, handle):
        if (code, handle) not in seen:
            p = where.get(handle)
            seen[(code, handle)] = bool(p) and R.let_go(p, code)
        return seen[(code, handle)]
    n = 0
    for t in tables:
        for code in list(t):
            v = t[code]
            recs = v if isinstance(v, list) else [v]
            keep = [r for r in recs if not away(code, r[0])]
            for r in recs:
                if away(code, r[0]):
                    GAVE_WAY.append((shop, code, r[0], False))
                    n += 1
            if not keep:
                del t[code]
            elif isinstance(v, list):
                t[code] = keep
    for code, url in list(known.items()):
        m = re.search(r"/products/([^/?#]+)", url or "")
        if m and away(code, m.group(1)):
            del known[code]
            GAVE_WAY.append((shop, code, m.group(1), True))
            n += 1
            print("  %s: %s let go, the listing is not this car: %s" % (shop, code, (where[m.group(1)].get("title") or "")[:70]))
    return n


def check_makers(shop, products, catalogue, known, tables):
    """give_way alone, for the shops read from pages, where apply() is not used. -> how many were taken off."""
    if not enabled() or shop in SKIP_SHOPS:
        return 0
    R = _rules(catalogue)
    return give_way(R, shop, products, known, tables) if R else 0


def apply(shop, products, catalogue, by_handle, by_raw, known, tables):
    """-> {car: (record, SKU as the shop writes it)} for listings nothing else placed.
    known: the cars this shop already has a row for. tables: the exact matches, SKU and title."""
    MADE.pop(shop, None)
    if not enabled() or shop in SKIP_SHOPS:
        return {}
    R = _rules(catalogue)
    if R is None:
        return {}
    give_way(R, shop, products, known, tables)
    cars = set(known)
    handles = set()
    for t in tables:
        cars |= set(t)
        for v in t.values():
            for r in (v if isinstance(v, list) else [v]):
                handles.add(r[0])
    for c, url in known.items():
        m = re.search(r"/products/([^/?#]+)", url or "")
        if m:
            handles.add(m.group(1))
        hw = re.match(r"^HW\d{2}[A-Z]?-(.+)$", c)
        if hw and hw.group(1) in by_raw:
            handles.add(by_raw[hw.group(1)][0])
    ties = {}
    for p in products:
        h = p.get("handle") or ""
        if h in handles or h not in by_handle:
            continue
        k, rule, why = R.judge(p)
        if why:
            WHY[why] += 1
        if k is None or k in cars:
            continue
        rec = by_handle[h]
        ties.setdefault(k, []).append((_live_price(rec) is None, _live_price(rec) or 0, h, rule, rec))
    out = {}
    for k, L in ties.items():
        _, _, h, rule, rec = min(L, key=lambda x: x[:3])      # in stock first, then the cheapest, as for exact matches
        out[k] = (rec, rec[2][0][0] or None)
        MADE.setdefault(shop, {})[k] = rule
        REPORT.append((shop, h, k, rule))
    n = collections.Counter(MADE.get(shop, {}).values())
    if out:
        print("  shop code rules %-22s +%4d cars | %s" % (shop, len(out), " ".join("%s %d" % (r, n[r]) for r in RULES if n[r])))
    return out
