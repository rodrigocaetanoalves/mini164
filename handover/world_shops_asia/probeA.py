#!/usr/bin/env python3
"""Stage A: read-only probe of each candidate: robots.txt, platform, terms text and ban phrases.
One request every 2 seconds per host. Writes /workspace/world-shops-asia/probeA.json and terms/."""
import json, re, sys, time, threading, urllib.request, urllib.error, html, os
UA = {"User-Agent": "myMINI164-price-check (+https://mymini164.com; support@mymini164.com)", "Accept": "*/*"}
OUT = "/workspace/world-shops-asia"
hosts = json.load(open(OUT + "/hosts.json"))
BAN = re.compile(r"(scrap|crawl|spider|robot|automated|automatic means|data[- ]?min|harvest|\bbots?\b|systematic|extract|raspagem|rob[oô]s?\b|automatiza|スクレイ|クローラ|ロボット|自動|機械的|无授权|爬虫|自动)", re.I)
TERMS_PATHS = ["/policies/terms-of-service","/pages/terms-of-service","/pages/terms-and-conditions","/terms-and-conditions","/terms","/pages/terms","/pages/terms-conditions","/terms-conditions","/pages/terms-of-use","/terms-of-use","/pages/tos","/legal/terms","/policies/terms","/pages/legal"]
def get(url, maxb=400000):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
            return r.status, r.geturl(), r.read(maxb).decode("utf-8","replace")
    except urllib.error.HTTPError as e:
        return e.code, url, ""
    except Exception as e:
        return 0, url, type(e).__name__ + ":" + str(e)[:80]
def text_of(h):
    h = re.sub(r"(?is)<(script|style).*?</\1>", " ", h)
    return html.unescape(re.sub(r"\s+"," ", re.sub(r"<[^>]+>"," ", h))).strip()
def probe(key, region):
    host, _, sub = key.partition("/")
    res = {"key": key, "region": region}
    def g(path):
        time.sleep(2)
        return get("https://%s%s" % (host, path))
    st, u, body = g("/robots.txt")
    res["robots_status"] = st
    if st == 0:
        res["error"] = body; return res
    res["robots"] = body[:3000] if st == 200 else ""
    st, u, home = g("/" + sub if sub else "/")
    res["home_status"] = st; res["home_url"] = u
    res["challenge"] = bool(st in (403,503) or re.search(r"cf-chl|Just a moment|captcha|Attention Required", home or ""))
    res["shopify"] = bool(re.search(r"cdn\.shopify\.com|Shopify\.theme|myshopify", home or ""))
    res["woo"] = bool(re.search(r"woocommerce|wp-content", home or "", re.I))
    res["generator"] = list(set(re.findall(r"(Shopline|shopline|Magento|Makeshop|makeshop|shop-pro|colorme|BASE|ecforce|wix\.com|squarespace|bigcommerce|prestashop|opencart|Nuvemshop|Tray|VTEX|Loja Integrada|Yampi|WooCommerce)", home or "")))[:6]
    res["title"] = (re.search(r"(?is)<title>(.*?)</title>", home or "") or [None,""])[1].strip()[:100]
    # platform APIs
    st, u, b = g("/products.json?limit=1")
    res["shopify_api"] = st == 200 and b.lstrip().startswith("{") and "products" in b[:50]
    st, u, b = g("/wp-json/wc/store/v1/products?per_page=1")
    res["woo_api"] = st == 200 and b.lstrip().startswith("[")
    # terms: links on homepage + common paths
    links = []
    for m in re.finditer(r'(?is)<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', home or ""):
        href, label = m.group(1), text_of(m.group(2))
        if re.search(r"terms|conditions|legal|tos|condi[cç]|termos|規約|特定商取引|利用|policy|policies", href + " " + label, re.I) and not re.search(r"privacy|refund|shipping|cookie", href + label, re.I):
            links.append(href)
    cand = []
    for l in links[:6] + TERMS_PATHS:
        if l.startswith("//"): l = "https:" + l
        if l.startswith("/"): l = "https://%s%s" % (host, l)
        if not l.startswith("http"): continue
        if l not in cand: cand.append(l)
    res["terms"] = []
    for l in cand[:8]:
        if len(res["terms"]) >= 2: break
        time.sleep(2)
        st, u, b = get(l)
        if st == 200 and len(b) > 1500:
            t = text_of(b)
            if not re.search(r"terms|conditions|規約|termos|condi", t[:3000] + u, re.I): continue
            fn = "%s/terms/%s_%d.txt" % (OUT, host.replace("/","_"), len(res["terms"]))
            open(fn,"w").write(u + "\n" + t)
            hits = [t[max(0,m.start()-160):m.end()+200] for m in BAN.finditer(t)][:6]
            res["terms"].append({"url": u, "chars": len(t), "ban_hits": hits})
    return res
def run(region, keys, results):
    for k in keys:
        try:
            r = probe(k, region)
        except Exception as e:
            r = {"key": k, "region": region, "error": repr(e)[:150]}
        results[k] = r
        json.dump(results, open(OUT + "/probeA.json","w"), indent=1, ensure_ascii=False)
        print(k, r.get("robots_status"), r.get("home_status"), "shopify" if r.get("shopify_api") else "", "woo" if r.get("woo_api") else "", len(r.get("terms",[])), flush=True)
results = json.load(open(OUT + "/probeA.json")) if os.path.exists(OUT + "/probeA.json") else {}
ths = []
for region, ks in hosts.items():
    ks = [k for k in ks if k not in results]
    t = threading.Thread(target=run, args=(region, ks, results)); t.start(); ths.append(t)
for t in ths: t.join()
print("done")
