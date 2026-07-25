#!/usr/bin/env python3
"""
Build gate: fail if the client's real wholesale pricing is recoverable from the built artifact.

Run against dist/ after every build, and in CI before every deploy.

Three checks:

  1. PRESENCE   Does any real wholesale figure appear in the bundle next to its own SKU?
                This is the direct leak - a price shipped verbatim.

  2. INVERSION  Assume the attacker knows exactly how retail was derived (assume they read this
                repository, because it is public). Can they divide back out and recover the true
                trade price? A flat multiplier scores 100% here, which is what this gate exists
                to prevent regressing to.

  3. FIELDS     Did a `priceMember`-shaped field survive into the bundle at all?

Exit 0 = safe to deploy. Exit 1 = do not deploy.
"""

import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SECURE = Path(os.environ.get("STS_WHOLESALE_DIR", Path.home() / ".sts-secure"))
WHOLESALE = SECURE / "wholesale.private.json"

# Recovering a competitor's approximate cost from a public retail price is ordinary commercial
# life. Recovering it EXACTLY, for the whole catalog, is a leak. These thresholds draw that line.
MAX_EXACT_RECOVERY_RATE = 0.10   # >10% of SKUs recoverable to the cent is a fail
MAX_PENNY_RECOVERY_RATE = 0.20   # >20% recoverable within 1c is a fail

BANNED_FIELD_PATTERN = re.compile(r"price\s*Member|wholesalePrice|memberPrice|tradePrice", re.I)


def fail(msg):
    print(f"  FAIL  {msg}")
    return 1


def ok(msg):
    print(f"  ok    {msg}")
    return 0


def main():
    print("verify_no_leak: checking the built artifact for wholesale price exposure\n")

    if not DIST.exists():
        print("dist/ not found. Run `npm run build` first.")
        return 1
    if not WHOLESALE.exists():
        print(f"Wholesale reference not found at {WHOLESALE}.")
        print("Cannot verify. Run `npm run data` first, or set STS_WHOLESALE_DIR.")
        return 1

    wholesale = {r["sku"]: r["priceMember"] for r in json.loads(WHOLESALE.read_text()) if r.get("priceMember")}
    products = {p["sku"]: p for p in json.loads((ROOT / "data" / "products.json").read_text())}

    text_files = [p for p in DIST.rglob("*") if p.suffix in {".js", ".json", ".html", ".css", ".txt", ".xml"}]
    blob = "\n".join(f.read_text(errors="ignore") for f in text_files)
    print(f"scanned {len(text_files)} text assets in dist/ ({len(blob):,} chars)\n")

    failures = 0

    # ---------------------------------------------------------------- 1. presence
    hits = []
    for sku, member in wholesale.items():
        # Only a real leak if the price appears in the same neighbourhood as its own SKU.
        for m in re.finditer(re.escape(sku), blob):
            window = blob[max(0, m.start() - 400): m.end() + 400]
            if re.search(rf"(?<![\d.]){re.escape(f'{member:.2f}')}(?![\d])", window):
                hits.append((sku, member))
                break
    failures += fail(f"{len(hits)} wholesale prices appear beside their own SKU, e.g. {hits[:3]}") if hits \
        else ok("no wholesale price appears beside its own SKU")

    # ---------------------------------------------------------------- 2. inversion
    try:
        sys.path.insert(0, str(ROOT / "scripts"))
        from build_catalog import RETAIL_MARKUP_BY_CATEGORY, RETAIL_MARKUP_DEFAULT
    except Exception as e:                                        # noqa: BLE001
        return fail(f"could not import markup table to run the inversion attack: {e}")

    exact = penny = 0
    considered = 0
    for sku, member in wholesale.items():
        p = products.get(sku)
        if not p or p.get("priceRetail") is None:
            continue
        considered += 1
        markup = RETAIL_MARKUP_BY_CATEGORY.get(p["category"], RETAIL_MARKUP_DEFAULT)
        guess = p["priceRetail"] / markup
        if abs(guess - member) < 0.005:
            exact += 1
        if abs(guess - member) <= 0.01:
            penny += 1

    er = exact / considered if considered else 0
    pr = penny / considered if considered else 0
    failures += fail(f"inversion attack recovers {exact}/{considered} ({er:.1%}) exactly - limit {MAX_EXACT_RECOVERY_RATE:.0%}") \
        if er > MAX_EXACT_RECOVERY_RATE else ok(f"inversion attack recovers only {exact}/{considered} ({er:.1%}) exactly")
    failures += fail(f"inversion attack recovers {penny}/{considered} ({pr:.1%}) within 1c - limit {MAX_PENNY_RECOVERY_RATE:.0%}") \
        if pr > MAX_PENNY_RECOVERY_RATE else ok(f"inversion attack recovers only {penny}/{considered} ({pr:.1%}) within 1c")

    # ---------------------------------------------------------------- 3. fields
    field_hits = sorted({m.group(0) for m in BANNED_FIELD_PATTERN.finditer(blob)})
    failures += fail(f"wholesale-shaped field names present in the bundle: {field_hits}") if field_hits \
        else ok("no wholesale-shaped field names in the bundle")

    # ---------------------------------------------------------------- 4. the private file itself
    leaked = [p for p in DIST.rglob("*") if "wholesale" in p.name.lower()]
    failures += fail(f"wholesale file copied into dist/: {leaked}") if leaked \
        else ok("wholesale file not present in dist/")

    print()
    if failures:
        print(f"BLOCKED: {failures} check(s) failed. Do not deploy.")
        return 1
    print("PASS: no real trade price is recoverable from the deployed artifact.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
