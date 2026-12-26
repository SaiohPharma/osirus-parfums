"""Verifie chaque prix de prix.js a la source et reecrit le fichier.

Une ligne : [boutique, prix CAD, en stock (1/0), lien, date de verification].
Si une boutique ne repond pas, l'ancien prix et son ancienne date restent en place.
"""
import json, re, sys, time, datetime, urllib.request, urllib.parse
from pathlib import Path
from zoneinfo import ZoneInfo

F = Path(__file__).parent.parent / "prix.js"
UA = {"User-Agent": "Mozilla/5.0 (compatible; OsirusParfums/1.0; +https://saiohpharma.github.io/osirus-parfums/)",
      "Accept-Language": "fr-CA,fr;q=0.9,en;q=0.8", "Cookie": "localization=CA; cart_currency=CAD"}
FORMAT = {"code": 75}
JOUR = datetime.datetime.now(ZoneInfo("America/Toronto")).strftime("%Y/%m/%d")


def lire(url):
    u = urllib.parse.quote(url, safe=":/?&=()%,.-_")
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25) as r:
        return r.read().decode("utf-8", "replace")


def devise(html):
    m = re.search(r'og:price:currency"\s+content="([A-Z]{3})"', html) or re.search(r'"priceCurrency"\s*:\s*"([A-Z]{3})"', html) \
        or re.search(r'Shopify\.currency\s*=\s*\{"active":"([A-Z]{3})"', html)
    return m and m.group(1)


def shopify(url, ml):
    base = url.split("?")[0]
    if devise(lire(base)) != "CAD":
        raise ValueError("devise autre que CAD")
    vs = json.loads(lire(base + ".js"))["variants"]
    if len(vs) > 1:
        bon = [v for v in vs if re.search(rf"(?<!\d){ml}\s*ml", v["title"], re.I)
               and not re.search(r"tester|decant|sample|preowned|final sale|damaged|refill-|set\b|no cello", v["title"], re.I)]
        bon = bon or [v for v in vs if re.search(r"full bottle", v["title"], re.I)]
        if not bon:
            raise ValueError("format introuvable")
        vs = bon
    v = vs[0]
    return v["price"] / 100, int(bool(v["available"]))


def page(url):
    html = lire(url)
    txt = re.sub(r"\s+", " ", html)
    if "thefragranceshop.ca" in url:
        fiche = txt[txt.index('itemtype="http://schema.org/Product"'):]
        fiche = fiche[:fiche.find("Write a review")] if "Write a review" in fiche else fiche[:9000]
        m = re.search(r'itemprop="price" content="([\d.]+)"', fiche)
        if not m or 'itemprop="priceCurrency" content="CAD"' not in fiche:
            raise ValueError("prix introuvable")
        return float(m.group(1)), int(bool(re.search(r'itemprop="availability" href="[^"]*InStock"', fiche)))
    offres = []
    for bloc in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S):
        try:
            pile = [json.loads(bloc)]
        except ValueError:
            continue
        while pile:
            o = pile.pop()
            if isinstance(o, list):
                pile += o
            elif isinstance(o, dict):
                if "price" in o and o.get("priceCurrency") == "CAD":
                    offres.append(o)
                pile += [x for x in o.values() if isinstance(x, (dict, list))]
    if len({str(o["price"]) for o in offres}) != 1:
        raise ValueError("prix ambigu ou absent")
    return float(offres[0]["price"]), int("OutOfStock" not in str(offres[0].get("availability", "")))


def main():
    src = F.read_text("utf-8")
    tete, corps = src.split("const PRIX=", 1)
    prix = json.loads(corps.strip().rstrip(";"))
    ok = ko = 0
    for pid, lignes in prix.items():
        for l in lignes:
            nom, ancien, stock, url, _ = l
            try:
                p, s = shopify(url, FORMAT.get(pid, 100)) if "/products/" in url and "dior.com" not in url else page(url)
                if not ancien * .4 <= p <= ancien * 2.5:
                    raise ValueError(f"prix improbable {p}")
                if (p, s) != (ancien, stock):
                    print(f"CHANGE  {pid} / {nom}: {ancien} -> {p}, stock {stock} -> {s}")
                l[1], l[2], l[4] = round(p, 2), s, JOUR
                ok += 1
            except Exception as e:
                ko += 1
                print(f"GARDE   {pid} / {nom}: {type(e).__name__} {e}")
            time.sleep(1.5)
    t = ",\n".join(json.dumps(k) + ":[\n" + ",\n".join(json.dumps(l, ensure_ascii=False, separators=(",", ":")) for l in v) + "]" for k, v in prix.items())
    F.write_text(tete + "const PRIX={\n" + t + "\n};\n", "utf-8")
    print(f"{ok} prix verifies, {ko} gardes tels quels")


if __name__ == "__main__":
    main()
