"""Tags for a shop listing, worked out from the shop's own title, variant name and description.

  normal           the ordinary release, as the shop sells it new
  chase            a chase version (title or variant says chase)
  signed           a signed or autographed copy
  set_bundle       a set, bundle, case, plushie or T-shirt size choice, or one price for several cars
  opened_preowned  the shop says opened, pre-owned or second hand
  damaged          the shop says damaged

Only "normal" counts towards a car's market value. The others are kept, marked, and shown apart.
Standard library only.
"""
import html
import re

TAGS = ("normal", "chase", "signed", "set_bundle", "opened_preowned", "damaged")

_CHASE = re.compile(r"\bchase\b", re.I)
_SIGNED = re.compile(r"\bsigned\b|\bautograph(ed)?\b|\bsignature (of|by)\b", re.I)
_SET = re.compile(r"\b(set|sets|bundle|plushie|plush|sealed case|full case|case of \d+|\d+\s*x?\s*case)\b", re.I)
_SIZE = re.compile(r"^(xxs|xs|s|m|l|xl|xxl|xxxl|2xl|3xl|4xl)$", re.I)
_OPENED = re.compile(r"\b(opened|open box|pre[- ]?owned|preowned|second[- ]hand)\b", re.I)
_DAMAGED = re.compile(r"(?<!battle )(?<!battle-)\bdamag", re.I)
# what the shop's description says (the long text): only these phrases count, never a bare word
_D_OPENED = re.compile(r"(\bhas been opened|\bhave been opened|\bbox (has been |was )?opened|\bopened (box|and|for)|\bpreviously opened|\bpre[- ]?owned|\bpreowned)", re.I)
_D_DAMAGED = re.compile(r"(is damaged|are damaged|has damage|damaged (box|packaging|card|blister)|box damage)", re.I)
_D_BUNDLE = re.compile(r"\bbundle set\b", re.I)
_NUM = re.compile(r"(?<![\w.])(?:#|no\.?\s?)\s?0*(\d{1,5})(?![\d])", re.I)


def text_of(markup):
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", markup or ""))).strip()


def desc_flags(markup):
    """What a description says, as a small tuple of words (so the long text need not be kept)."""
    if not markup:
        return ()
    t = text_of(markup)
    out = []
    if _D_OPENED.search(t):
        out.append("opened")
    if _D_DAMAGED.search(t):
        out.append("damaged")
    if _D_BUNDLE.search(t):
        out.append("bundle")
    return tuple(out)


def car_numbers(text):
    """Numbers written as #123 or No. 123 in a title or variant name, in order."""
    out = []
    for m in _NUM.finditer(text or ""):
        n = int(m.group(1))
        if n not in out:
            out.append(n)
    return out


def classify(title, variant="", flags=(), set_entry=False):
    """The tag of one listing. set_entry is True when the catalogue entry is itself a set
    (MGTS0021, a Hot Wheels -SET): its own listing is then the ordinary one, not a bundle."""
    title = title or ""
    variant = (variant or "").strip()
    if variant.lower() in ("default title", "default"):
        variant = ""
    both = title + " | " + variant
    if _DAMAGED.search(both) or "damaged" in flags:
        return "damaged"
    if not set_entry:
        many = len(car_numbers(title)) >= 2 and ("&" in title or re.search(r"\bset\b", title, re.I))
        if _SET.search(both) or _SIZE.match(variant) or many or "bundle" in flags:
            return "set_bundle"
    if _SIGNED.search(both):
        return "signed"
    if _CHASE.search(both):
        return "chase"
    if _OPENED.search(both) or "opened" in flags:
        return "opened_preowned"
    return "normal"
