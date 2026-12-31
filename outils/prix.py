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
FORMAT = {"code": 75, "cool": 125, "club": 105, "aventus": 10, "grandsoir": 10}
JOUR = datetime.datetime.now(ZoneInfo("America/Toronto")).strftime("%Y/%m/%d")


BOUTIQUES = {h for h in re.findall(r'"https://([^/"]+)/', F.read_text("utf-8"))}


class Sur(urllib.request.HTTPRedirectHandler):
    """Une boutique ne peut pas nous renvoyer vers un site inconnu."""
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        verifier(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def verifier(url):
    u = urllib.parse.urlsplit(url)
    if u.scheme != "https" or (u.hostname or "").removeprefix("www.") not in {b.removeprefix("www.") for b in BOUTIQUES}:
        raise ValueError("adresse refusee")


OUVRE = urllib.request.build_opener(Sur)


def lire(url):
    verifier(url)
    u = urllib.parse.quote(url, safe=":/?&=()%,.-_")
    with OUVRE.open(urllib.request.Request(u, headers=UA), timeout=25) as r:
        b = r.read(8_000_001)
    if len(b) > 8_000_000:
        raise ValueError("page trop lourde")
    return b.decode("utf-8", "replace")


def devise(html):
    m = re.search(r'Shopify\.currency\s*=\s*\{"active":"([A-Z]{3})"', html) or re.search(r'og:price:currency"\s+content="([A-Z]{3})"', html) \
        or re.search(r'"priceCurrency"\s*:\s*"([A-Z]{3})"', html)
    return m and m.group(1)


def shopify(url, ml):
    base = url.split("?")[0]
    if devise(lire(base)) != "CAD":
        raise ValueError("devise autre que CAD")
    vs = json.loads(lire(base + ".js"))["variants"]
    if len(vs) > 1:
        bon = [v for v in vs if re.search(rf"(?<!\d){ml}\s*ml", v["title"], re.I)
               and not re.search(r"tester|decant|sample|preowned|final sale|damaged|demonstration|gift set|refill-|set\b|no cello", v["title"], re.I)]
        bon = bon or [v for v in vs if re.search(r"full bottle", v["title"], re.I)]
        if not bon:
            raise ValueError("format introuvable")
        vs = bon
    v = vs[0]
    return v["price"] / 100, int(bool(v["available"]))


def page(url, ml):
    html = lire(url)
    txt = re.sub(r"\s+", " ", html)
    if "thefragranceshop.ca" in url:
        i = txt.index('itemtype="http://schema.org/Product"')
        m = re.compile(r'itemprop="priceCurrency" content="CAD" /><meta itemprop="price" content="([\d.]+)" />(.{0,120})').search(txt, i, i + 12000)
        if not m:
            raise ValueError("prix introuvable")
        return float(m.group(1)), int("InStock" in m.group(2))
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
                if isinstance(o.get("offers"), dict) and o.get("size"):  # une offre par format : garder la bonne
                    t = re.match(r"\s*(\d+)", str(o["size"]))
                    if not t or int(t.group(1)) != ml or re.search("refill|recharge", str(o["size"]), re.I):
                        continue
                if "price" in o and o.get("priceCurrency") == "CAD":
                    offres.append(o)
                pile += [x for x in o.values() if isinstance(x, (dict, list))]
    if len({str(o["price"]) for o in offres}) != 1:
        raise ValueError("prix ambigu ou absent")
    return float(offres[0]["price"]), int("OutOfStock" not in str(offres[0].get("availability", "")))


def suivre(tete, prix):
    """Parfums sans historique public : un point quand le prix moyen change, sinon un par mois."""
    m = re.search(r"const SUIVI=(\{.*?\});", tete, re.S)
    if not m:
        return tete
    suivi = json.loads(m.group(1))
    # valeur de toute la collection, un point par jour ; meme calcul que la page (cost)
    total = 0
    for lignes in prix.values():
        bons = [l for l in lignes if l[1] > 0]
        bons = [l for l in bons if l[2]] or bons
        total += int(sum(l[1] for l in bons) / len(bons) + .5) if bons else 0
    suivi["total"] = [p for p in suivi.get("total", []) if p[0] != JOUR] + [[JOUR, total]]
    for pid, points in suivi.items():
        lignes = prix.get(pid) or []
        if not lignes:
            continue
        v = round(sum(l[1] for l in lignes) / len(lignes), 2)
        if v != points[-1][1] or JOUR[:7] != points[-1][0][:7]:
            points[:] = [p for p in points if p[0] != JOUR] + [[JOUR, v]]
    return tete[:m.start()] + "const SUIVI=" + json.dumps(suivi, separators=(",", ":")) + ";" + tete[m.end():]


def main():
    src = F.read_text("utf-8")
    tete, corps = src.split("const PRIX=", 1)
    prix = json.loads(corps.strip().rstrip(";"))
    ok = ko = 0
    for pid, lignes in prix.items():
        for l in lignes:
            nom, ancien, stock, url, _ = l
            try:
                p, s = shopify(url, FORMAT.get(pid, 100)) if "/products/" in url and "dior.com" not in url else page(url, FORMAT.get(pid, 100))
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
    tete = suivre(tete, prix)
    t = ",\n".join(json.dumps(k) + ":[\n" + ",\n".join(json.dumps(l, ensure_ascii=False, separators=(",", ":")) for l in v) + "]" for k, v in prix.items())
    F.write_text(tete + "const PRIX={\n" + t + "\n};\n", "utf-8")
    print(f"{ok} prix verifies, {ko} gardes tels quels")


if __name__ == "__main__":
    main()
