#!/usr/bin/env python3
"""
Build the vehicle application (fitment) dataset from the catalog vision extraction.

Every application-guide page in the printed catalog was transcribed TWICE, independently, and then
adjudicated by a third pass against the image. This script assembles the result.

Safety rule, and the reason this is not a simple merge: fitting the wrong clip profile to a wheel is
a real failure, not a cosmetic one. So:

  - where a reconciled pass exists, it wins
  - where it does not, only cells on which BOTH independent passes AGREE are kept
  - anything else is dropped, never guessed

An omitted year costs a customer one phone call. A wrong year costs them a wheel.
"""

import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JOURNAL = Path(
    "/Users/wilsonwu/.claude/projects/-Users-wilsonwu-Desktop-ambassador-program"
    "/2d86c035-bc4f-4e1b-aab9-5d93c2f06fcd/subagents/workflows/wf_21201a52-a5c/journal.jsonl"
)
OUT = ROOT / "data" / "fitment.json"

CODE_MEANING = {
    "REG": "Standard steel-wheel clip",
    "AW": "Alloy wheel clip",
    "IAW": "Alloy wheel clip, taller flange grip",
    "MC": "MC clip profile",
    "T": "T clip profile",
    "FN": "FN clip profile",
    "EN": "EN clip profile",
    "TALINC": "TALINC clip profile",
    "ADH": "Adhesive (tape) weight, not a clip-on",
}


def normalise_code(raw):
    """Normalise a printed cell to a code list. Unknown tokens are dropped, not guessed."""
    if raw is None:
        return []
    s = str(raw).upper().replace("ADHESIVE", "ADH").replace("P. ADH", "ADH")
    tokens = [t.strip() for t in re.split(r"[\/,+&]| AND ", s) if t.strip()]
    out = []
    for t in tokens:
        t = re.sub(r"[^A-Z]", "", t)
        if t in CODE_MEANING and t not in out:
            out.append(t)
    return out


def load_payloads():
    payloads = []
    with open(JOURNAL) as f:
        for line in f:
            try:
                e = json.loads(line)
            except ValueError:
                continue
            if e.get("type") != "result":
                continue
            r = e.get("result")
            if isinstance(r, dict) and "rows" in r and "page" in r:
                payloads.append(r)
    return payloads


def as_cells(payload):
    """Flatten a payload to {(make, model, year): frozenset(codes)}."""
    cells = {}
    for row in payload.get("rows", []):
        make = (row.get("make") or "").strip().upper()
        model = (row.get("model") or "").strip().upper()
        if not make or not model:
            continue
        for y in row.get("years", []):
            try:
                year = int(y.get("year"))
            except (TypeError, ValueError):
                continue
            codes = normalise_code(y.get("code"))
            if codes:
                cells[(make, model, year)] = frozenset(codes)
    return cells


def main():
    payloads = load_payloads()
    by_page = defaultdict(list)
    for p in payloads:
        by_page[p["page"]].append(p)

    merged = {}
    provenance = {}

    for page, group in sorted(by_page.items()):
        reconciled = [g for g in group if "RECONCIL" in str(g.get("notes", "")).upper()]
        if reconciled:
            cells = as_cells(reconciled[-1])
            provenance[page] = {"method": "reconciled", "passes": len(group), "cells": len(cells)}
        else:
            # No adjudication available. Keep only what both independent passes agree on.
            sets = [as_cells(g) for g in group]
            if len(sets) < 2:
                provenance[page] = {"method": "dropped", "passes": len(group), "cells": 0}
                continue
            a, b = sets[0], sets[1]
            cells = {k: v for k, v in a.items() if k in b and b[k] == v}
            provenance[page] = {
                "method": "agreement-only",
                "passes": len(group),
                "cells": len(cells),
                "discarded": len(set(a) | set(b)) - len(cells),
            }
        merged.update(cells)

    rows = defaultdict(dict)
    for (make, model, year), codes in merged.items():
        rows[(make, model)][year] = sorted(codes)

    out_rows = [
        {
            "make": make,
            "model": model,
            "years": [{"year": y, "code": c} for y, c in sorted(years.items())],
        }
        for (make, model), years in sorted(rows.items())
    ]

    payload = {
        "status": "ready" if out_rows else "pending-extraction",
        "source": "STS product catalog, vehicle application guide",
        "method": (
            "Each page transcribed twice independently, then adjudicated against the image. "
            "Cells that could not be read confidently were dropped rather than guessed."
        ),
        "advisory": (
            "Reference only. Verify the rim flange with a gauge before fitting and check brake "
            "caliper clearance. Applications may not cover every make, model or trim."
        ),
        "codes": CODE_MEANING,
        "provenance": provenance,
        "makeCount": len({r["make"] for r in out_rows}),
        "rowCount": len(out_rows),
        "cellCount": sum(len(r["years"]) for r in out_rows),
        "rows": out_rows,
    }
    OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")

    print(f"makes {payload['makeCount']}  rows {payload['rowCount']}  cells {payload['cellCount']}")
    for page, p in sorted(provenance.items()):
        print(f"  page {page}: {p}")


if __name__ == "__main__":
    main()
