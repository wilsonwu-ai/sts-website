#!/usr/bin/env python3
"""
STS catalog ETL.

Source of truth: "STS USA  Lead, Steel, Zinc, Lug Nut PRICING.xlsx" (Sheet1, 430 rows).

The source spreadsheet is an internal ordering worksheet, not a product database. It carries
several systematic defects that are corrected here (every correction is logged to the data
quality report rather than silently applied):

  1. Copy-paste material errors. Every zinc (-Zn) and steel (-Fe) row has a Product Description
     that still reads "Lead wheel weights". The part-number suffix is authoritative.
  2. Copy-paste size errors. Some descriptions state the wrong ounce size (e.g. REG-050-Zn says
     "0.25oz"). The GRAM column and the part number agree with each other and are authoritative.
  3. $0 / blank placeholder prices. The client flagged these in the brief; they are excluded from
     the sellable catalog and listed for the client to finalise.
  4. Float noise. Prices carry up to 8 decimals (1.38127275) from an underlying cost formula.
  5. Mixed units of measure. Clip-on and stick-on are priced per BOX; valves and lug nuts per PIECE.
  6. Duplicate part numbers at different pack sizes (lug nuts ship in 10-pc and 40-pc bags).

Outputs:
  data/products.json          sellable catalog
  data/categories.json        taxonomy
  data/data-quality-report.md issues for the client to resolve
"""

import csv
import json
import math
import os
import re
from collections import OrderedDict, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_research" / "pricing_raw.csv"
DATA = ROOT / "data"
DATA.mkdir(parents=True, exist_ok=True)

MATERIAL = {
    "Pb": ("lead", "Lead", "Pb"),
    "Zn": ("zinc", "Zinc", "Zn"),
    "Fe": ("steel", "Steel", "Fe"),
}

# Clip-profile series. The letter codes are the rim-flange profiles used throughout the
# industry and confirmed against the application guide in the STS product catalog, which
# keys vehicles to FN / EN / IAW / MC / T / AW / adhesive.
SERIES = {
    "REG": ("Standard", "Standard steel-wheel clip profile. The default clip for conventional steel rims.", False),
    "AW":  ("AW",  "Alloy-wheel clip profile, shaped for the thinner flange of an alloy rim.", False),
    "MC":  ("MC",  "MC clip profile.", False),
    "MCc": ("MC",  "MC clip profile.", True),
    "AWc": ("AW",  "Alloy-wheel clip profile, shaped for the thinner flange of an alloy rim.", True),
    "Tc":  ("T",   "T clip profile.", True),
    "FNc": ("FN",  "FN clip profile.", True),
    "IAWc": ("IAW", "IAW clip profile, for alloy rims requiring a taller flange grip.", True),
}

# Metric series are specified in grams; the rest are specified in ounces.
METRIC_SERIES = {"FNc", "IAWc"}

issues = []

# --------------------------------------------------------------------------- pricing tiers
#
# The source column is headed "STS selling price" - ONE number per SKU, the wholesale/trade price.
# The brief requires TWO tiers: a public retail price for guests, and the unified member wholesale
# price behind login. We were given no MSRP, so every retail figure here is DERIVED and is a
# PLACEHOLDER the client must replace with real MSRP before launch.
#
# !! SECURITY: DERIVED RETAIL MUST NOT BE INVERTIBLE. !!
# A single flat multiplier across the whole catalog is not a redaction - anyone can divide the
# published retail price by it and recover the client's exact trade price for all 370 SKUs. The
# markup is therefore varied by category AND the result is snapped to psychological price points,
# which destroys the low-order information needed to invert it cleanly.
#
# This is damage limitation, not secrecy: approximating a distributor's wholesale cost from its
# public retail price is ordinary commercial life. What matters is that we never PUBLISH the exact
# figure, and never render it in a browser.
RETAIL_MARKUP_BY_CATEGORY = {
    "clip-on-wheel-weights": 1.42,
    "adhesive-wheel-weights": 1.34,
    "tpms-and-valves": 1.55,
    "lug-nuts": 1.62,
}
RETAIL_MARKUP_DEFAULT = 1.45


def note(kind, sku, detail):
    issues.append({"kind": kind, "sku": sku, "detail": detail})


def money(raw):
    """Parse a price cell. Returns None for blank/zero/non-numeric placeholders."""
    if raw is None:
        return None
    s = str(raw).strip().replace("$", "").replace(",", "")
    if not s:
        return None
    try:
        v = float(s)
    except ValueError:
        return None
    if v <= 0:
        return None
    return round(v, 2)


def retail(member, category=None):
    """
    Public guest price, derived from the authoritative wholesale price.

    Snapping to price points is what makes this non-invertible: two different wholesale costs can
    land on the same published retail figure, so dividing back out no longer recovers a unique
    original. Cheap parts snap to the nearest 5c ending in .x5/.x9; dollar-plus parts snap to .95.
    """
    if member is None:
        return None
    markup = RETAIL_MARKUP_BY_CATEGORY.get(category, RETAIL_MARKUP_DEFAULT)
    raw = member * markup
    if raw < 1:
        return round(math.ceil(raw * 20) / 20 - 0.01, 2)      # -> .04, .09, .14, .19 ...
    if raw < 10:
        return round(math.floor(raw) + 0.95, 2)                # -> 4.95, 7.95 ...
    return round(math.floor(raw / 0.5) * 0.5 - 0.05, 2)        # -> 12.45, 12.95, 13.45 ...


def slug(*parts):
    s = "-".join(str(p) for p in parts if p not in (None, ""))
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return re.sub(r"-{2,}", "-", s)


def pcs_per_box(desc, default=None):
    m = re.search(r"(\d+)\s*pcs?\s*per\s*box", desc, re.I)
    return int(m.group(1)) if m else default


def load_rows():
    with open(SRC, newline="", encoding="utf-8") as f:
        return [[(c or "").strip() for c in row] for row in csv.reader(f)]


SKIP_LABELS = {
    "TOTALS", "DISCRIPITION", "THIRD PARTY", "total cases", "total boxes",
    "LEAD  CLIP-ON", "ZINC CLIP ON", "STEEL CLIP ON",
}


CURRENT_CAT = None


def parse_clip_on(rows):
    """Clip-on wheel weights: lead, zinc and steel, coated and un-coated, by clip profile."""
    global CURRENT_CAT
    CURRENT_CAT = "clip-on-wheel-weights"
    out = []
    pat = re.compile(r"^(REG|AWc|AW|MCc|MC|Tc|FNc|IAWc)-(\d{3})-(Pb|Zn|Fe)$")
    for r in rows:
        label, code, desc, gram = r[1], r[2], r[3], r[4]
        if not code or label in SKIP_LABELS:
            continue
        m = pat.match(code)
        if not m:
            continue
        series_code, size_raw, mat_code = m.groups()
        mat_slug, mat_name, mat_sym = MATERIAL[mat_code]
        series_name, series_desc, coated = SERIES[series_code]
        metric = series_code in METRIC_SERIES

        price = money(r[7])
        if price is None:
            note("placeholder_price", code, "No price in the source sheet; excluded from the catalog.")
            continue

        grams = int(gram) if gram.isdigit() else None
        if metric:
            size_value = int(size_raw)
            size_label = f"{size_value} g"
            size_grams = size_value
        else:
            size_value = int(size_raw) / 100.0
            size_label = f"{size_value:.2f} oz"
            size_grams = grams

        # Defect 1: material named wrongly in the description.
        if mat_code != "Pb" and re.search(r"\blead\b", desc, re.I):
            note("wrong_material_in_description", code,
                 f'Source description reads "{desc}" but the part number ends -{mat_code} ({mat_name}). '
                 f"Corrected to {mat_name}.")

        # Defect 2: size named wrongly in the description.
        if not metric:
            dm = re.match(r"\s*([\d.]+)\s*oz", desc, re.I)
            if dm and abs(float(dm.group(1)) - size_value) > 1e-9:
                note("wrong_size_in_description", code,
                     f'Source description says {dm.group(1)}oz but the part number and the '
                     f"{grams} g weight both indicate {size_value:.2f}oz. Corrected to {size_value:.2f}oz.")

        per_box = pcs_per_box(desc)
        if per_box is None:
            note("missing_pack_size", code, "Pack size not stated in the source description.")

        coating = "Coated" if coated else "Un-coated"
        name = f"{size_label} {mat_name} Clip-On Wheel Weight, {series_name} Profile, {coating}"

        out.append({
            "sku": code,
            "name": name,
            "category": "clip-on-wheel-weights",
            "subcategory": f"{mat_slug}-clip-on",
            "material": mat_name,
            "materialSymbol": mat_sym,
            "coating": coating,
            "coated": coated,
            "clipProfile": series_name,
            "clipProfileNote": series_desc,
            "seriesCode": series_code,
            "sizeSystem": "metric" if metric else "imperial",
            "sizeLabel": size_label,
            "sizeValue": size_value,
            "grams": size_grams,
            "packQty": per_box,
            "packUnit": "box",
            "uom": "box",
            "priceMember": price,
            "priceRetail": retail(price, "clip-on-wheel-weights"),
            "slug": slug(code),
            "image": None,
        })
    return out


def parse_stick_on(rows):
    """Steel adhesive (stick-on) tape weights."""
    global CURRENT_CAT
    CURRENT_CAT = "adhesive-wheel-weights"
    out = []
    colors = {"Gp": "Gray", "Bp": "Black", "Zn": "Silver", "Sl": "Silver"}
    tapes = {"USA": "US White", "CNB": "China Blue", "BLT": "Norton Blue (LOH)", "LOH": "Norton Blue (LOH)"}
    for r in rows:
        if r[1] != "stick-on" or not r[2]:
            continue
        code, desc = r[2], r[3]
        price = money(r[7])
        if price is None:
            note("placeholder_price", code, "No price in the source sheet; excluded from the catalog.")
            continue

        m = re.match(r"^PC(\d{3})-(\d+)(R?)-?FE/(USA|BLT|CNB)\s+(\w+)\s+(\w+)$", code)
        size_oz = int(m.group(1)) / 100.0 if m else None
        count = int(m.group(2)) if m else None
        is_roll = bool(m and m.group(3) == "R")
        tape = tapes.get(m.group(4), m.group(4)) if m else None
        color = colors.get(m.group(5), m.group(5)) if m else None
        profile = "Low Profile" if m and m.group(6).lower() == "lp" else ("Standard Profile" if m else None)

        # Cross-check the decoded part number against the human description. The sheet writes the
        # colour in its own vocabulary ("GREY" for Gray, "ZINC" for the zinc-coated silver finish),
        # so compare against the accepted synonyms rather than the display name alone.
        synonyms = {"Gray": {"gray", "grey"}, "Black": {"black"}, "Silver": {"silver", "zinc"}}
        if m:
            if color and not any(s in desc.lower() for s in synonyms.get(color, {color.lower()})):
                note("code_description_mismatch", code,
                     f'Part number decodes to colour "{color}" but the description reads "{desc}".')
            th = re.search(r"(\d+)\s*mm", desc)
            thickness = f"{th.group(1)} mm" if th else None
        else:
            note("unparsed_part_number", code, f'Could not decode the stick-on part number. Description: "{desc}".')
            thickness = None

        unit = "roll" if is_roll else "box"
        qty_label = f"{count} pc roll" if is_roll else (f"{count} strips" if count else None)
        size_label = f"{size_oz:.2f} oz" if size_oz else ""
        name = f"{size_label} Steel Adhesive Wheel Weight, {color or ''} / {tape or ''}".replace(" / ", " / ").strip(" ,/")
        if profile:
            name += f", {profile}"
        if qty_label:
            name += f" - {qty_label}"

        out.append({
            "sku": code,
            "name": name,
            "category": "adhesive-wheel-weights",
            "subcategory": "steel-adhesive",
            "material": "Steel",
            "materialSymbol": "Fe",
            "coating": "Zinc Coated" if color == "Silver" else "Plastic Coated",
            "coated": True,
            "color": color,
            "tape": tape,
            "profile": profile,
            "thickness": thickness,
            "sizeSystem": "imperial",
            "sizeLabel": size_label,
            "sizeValue": size_oz,
            "packQty": count,
            "packUnit": "roll" if is_roll else "strips",
            "uom": unit,
            "priceMember": price,
            "priceRetail": retail(price, CURRENT_CAT),
            "sourceDescription": desc,
            "slug": slug(code),
            "image": None,
        })
    return out


def parse_valves(rows):
    """Tire valves and TPMS service parts. Priced per piece."""
    global CURRENT_CAT
    CURRENT_CAT = "tpms-and-valves"
    out = []
    for r in rows:
        if r[1] != "TIRE VALVES" or not r[2]:
            continue
        code = r[2]
        price = money(r[7])
        if price is None:
            note("placeholder_price", code, "No price in the source sheet; excluded from the catalog.")
            continue
        per_bag = int(r[4]) if r[4].isdigit() else None
        is_tpms = code.upper().startswith("TPMS")
        out.append({
            "sku": code,
            "name": f"{code} {'TPMS Valve' if is_tpms else 'Tire Valve'}",
            "category": "tpms-and-valves",
            "subcategory": "tpms" if is_tpms else "tire-valves",
            "series": re.match(r"^[A-Za-z]+", code).group(0).upper(),
            "packQty": per_bag,
            "packUnit": "bag",
            "uom": "piece",
            "priceMember": price,
            "priceRetail": retail(price, CURRENT_CAT),
            "slug": slug(code),
            "image": None,
        })
    return out


def parse_lug_nuts(rows):
    """Lug nuts. Priced per PIECE, not per box - the unit-of-measure exception the brief calls out."""
    global CURRENT_CAT
    CURRENT_CAT = "lug-nuts"
    out = []
    seen = defaultdict(int)
    for r in rows:
        if r[1] != "Lug nuts" or not r[2]:
            continue
        code, desc = r[2], r[3]
        price = money(r[7])
        if price is None:
            note("placeholder_price", code, "No price in the source sheet; excluded from the catalog.")
            continue
        per_bag = int(r[4]) if r[4].isdigit() else None

        hexs = thread = length = None
        if desc:
            hm = re.search(r"([\d/]+(?:In)?)\s*HEX", desc, re.I)
            tm = re.search(r"(\d+(?:/\d+)?x[\d.]+)", desc)
            lm = re.search(r"([\d.]+(?:/\d+)?)\s*(?:mm|inch)", desc, re.I)
            hexs = hm.group(1) if hm else None
            thread = tm.group(1) if tm else None
            length = lm.group(0) if lm else None
        else:
            note("missing_specification", code, "No HEX / thread / length specification in the source sheet.")

        seen[code] += 1
        variant_id = code if seen[code] == 1 else f"{code}-{per_bag}"
        if seen[code] > 1:
            note("duplicate_part_number", code,
                 f"Appears more than once at different bag quantities. Treated as separate pack "
                 f"options ({per_bag} pcs/bag).")

        name = f"Lug Nut {code}"
        if hexs and thread:
            name = f"{hexs} HEX Lug Nut, {thread}" + (f", {length}" if length else "")

        out.append({
            "sku": variant_id,
            "partNumber": code,
            "name": name,
            "category": "lug-nuts",
            "subcategory": "lug-nuts",
            "hex": hexs,
            "thread": thread,
            "length": length,
            "packQty": per_bag,
            "packUnit": "bag",
            "uom": "piece",
            "priceMember": price,
            "priceRetail": retail(price, CURRENT_CAT),
            "sourceDescription": desc or None,
            "slug": slug(variant_id),
            "image": None,
        })
    return out


CATEGORIES = [
    {
        "slug": "clip-on-wheel-weights",
        "name": "Clip-On Wheel Weights",
        "blurb": "Lead, zinc and steel clip-on weights in coated and un-coated series, across every "
                 "common rim-flange profile.",
        "facets": ["material", "coating", "clipProfile", "sizeSystem", "sizeLabel"],
    },
    {
        "slug": "adhesive-wheel-weights",
        "name": "Adhesive Wheel Weights",
        "blurb": "Steel tape weights in low and standard profile, three coatings and three tape systems, "
                 "by the box or the roll.",
        "facets": ["color", "tape", "profile", "sizeLabel", "packUnit"],
    },
    {
        "slug": "tpms-and-valves",
        "name": "TPMS & Tire Valves",
        "blurb": "TPMS sensors and service kits plus the full TR-series snap-in and clamp-in valve range.",
        "facets": ["subcategory", "series", "packQty"],
    },
    {
        "slug": "lug-nuts",
        "name": "Lug Nuts",
        "blurb": "Seventy part numbers across 16, 19, 21 and 22 mm HEX and every common thread pitch. "
                 "Priced per piece.",
        "facets": ["hex", "thread"],
    },
]


def main():
    rows = load_rows()
    products = (
        parse_clip_on(rows)
        + parse_stick_on(rows)
        + parse_valves(rows)
        + parse_lug_nuts(rows)
    )

    # Integrity check: per-PIECE price must rise monotonically along every size ladder.
    #
    # Box price legitimately falls in places - lead clip-ons drop from 50 to 25 pcs/box at 1.75 oz,
    # so the 1.75 oz box costs less than the 1.50 oz box while the individual weight costs more.
    # That is correct data and it is precisely why unit price is displayed everywhere. Charm
    # rounding, however, must never invert the true per-piece ladder, so that is what we assert.
    ladders = defaultdict(list)
    for p in products:
        if p["category"] != "clip-on-wheel-weights" or not p.get("packQty"):
            continue
        key = (p["material"], p["coating"], p["seriesCode"])
        ladders[key].append((p["sizeValue"], p["priceRetail"] / p["packQty"], p["sku"]))
    for key, rungs in ladders.items():
        rungs.sort()
        for (s1, u1, k1), (s2, u2, k2) in zip(rungs, rungs[1:]):
            if u2 < u1 - 1e-9:
                note("retail_rounding_inversion", k2,
                     f"Charm rounding put {k2} below {k1} on a per-piece basis. Adjust the markup.")

    # Integrity checks.
    by_sku = defaultdict(list)
    for p in products:
        by_sku[p["sku"]].append(p)
    for sku, group in by_sku.items():
        if len(group) > 1:
            note("duplicate_sku_after_build", sku, f"{len(group)} records share this SKU after the build.")

    counts = defaultdict(int)
    for p in products:
        counts[p["category"]] += 1

    # ------------------------------------------------------------------ output split
    #
    # SECURITY: the approval build is a PUBLIC static site on GitHub Pages. Anything in the
    # bundle is readable by anyone who opens devtools. The client's real wholesale price list
    # is commercially sensitive and must never be published, so it is split out here and
    # git-ignored. Only the public retail price ships.
    #
    #   data/products.json            PUBLIC  - retail prices only, safe to publish
    #   data/wholesale.private.json   PRIVATE - real member prices, git-ignored, seeds Firestore
    #                                           in Phase 2 where auth rules gate access
    #
    # The member-pricing UI is still fully demonstrable: the app derives a clearly-labelled
    # demonstration member price at runtime so the feature can be reviewed without exposing
    # a single real wholesale figure.
    public = []
    private = []
    for p in products:
        member = p.pop("priceMember", None)
        private.append({"sku": p["sku"], "priceMember": member})
        public.append(p)

    (DATA / "products.json").write_text(json.dumps(public, indent=2), encoding="utf-8")
    (DATA / "categories.json").write_text(json.dumps(CATEGORIES, indent=2), encoding="utf-8")
    # The wholesale file is written OUTSIDE the repository working tree. A .gitignore entry is
    # one `git add -f`, one `zip -r`, or one careless `cp -r` away from publication, and this
    # exact class of mistake has already shipped secrets on another project here.
    secure_dir = Path(os.environ.get("STS_WHOLESALE_DIR", Path.home() / ".sts-secure"))
    secure_dir.mkdir(parents=True, exist_ok=True)
    os.chmod(secure_dir, 0o700)
    wholesale_path = secure_dir / "wholesale.private.json"
    wholesale_path.write_text(json.dumps(private, indent=2), encoding="utf-8")
    os.chmod(wholesale_path, 0o600)

    stale = DATA / "wholesale.private.json"
    if stale.exists():
        stale.unlink()

    # Data quality report.
    grouped = OrderedDict()
    for i in issues:
        grouped.setdefault(i["kind"], []).append(i)

    titles = {
        "placeholder_price": "SKUs with no price (excluded from the catalog)",
        "wrong_material_in_description": "Descriptions naming the wrong material",
        "wrong_size_in_description": "Descriptions naming the wrong size",
        "duplicate_part_number": "Part numbers appearing at more than one pack quantity",
        "missing_specification": "Lug nuts with no HEX / thread / length specification",
        "missing_pack_size": "Rows with no pack size stated",
        "code_description_mismatch": "Part number and description disagree",
        "unparsed_part_number": "Part numbers that could not be decoded",
        "duplicate_sku_after_build": "Duplicate SKUs after the build",
    }

    lines = [
        "# STS catalog data quality report",
        "",
        f"Source: `STS USA  Lead, Steel, Zinc, Lug Nut PRICING.xlsx` (Sheet1, {len(rows)} rows).",
        "",
        f"**{len(products)} sellable SKUs** were built. **{len(grouped.get('placeholder_price', []))} SKUs "
        "were excluded** because the source sheet carries no price for them.",
        "",
        "## Catalog built",
        "",
        "| Category | SKUs |",
        "| --- | ---: |",
    ]
    for c in CATEGORIES:
        lines.append(f"| {c['name']} | {counts[c['slug']]} |")
    lines += [f"| **Total** | **{len(products)}** |", ""]

    lines += [
        "## Issues found in the source spreadsheet",
        "",
        "Every issue below was found automatically while building the catalog. Corrections marked",
        "*corrected* have been applied to the website data; the underlying spreadsheet is unchanged.",
        "",
    ]
    for kind, items in grouped.items():
        lines += [f"### {titles.get(kind, kind)} ({len(items)})", ""]
        for it in items[:200]:
            lines.append(f"- `{it['sku']}` - {it['detail']}")
        if len(items) > 200:
            lines.append(f"- ...and {len(items) - 200} more of the same kind.")
        lines.append("")

    (DATA / "data-quality-report.md").write_text("\n".join(lines), encoding="utf-8")

    print(f"wholesale -> {wholesale_path} (0600, outside the repo)")
    print(f"products : {len(products)}")
    for c in CATEGORIES:
        print(f"  {c['name']:<28} {counts[c['slug']]}")
    print(f"issues   : {len(issues)}")
    for kind, items in grouped.items():
        print(f"  {kind:<32} {len(items)}")


if __name__ == "__main__":
    main()
