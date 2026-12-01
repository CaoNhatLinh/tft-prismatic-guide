"""Refresh factual layout data for the guide's TFTFlow compositions.

Requires beautifulsoup4. Pass --cache DIR to reuse saved composition HTML.
"""
import argparse
import json
from pathlib import Path
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup


def extract(html, units):
    page = BeautifulSoup(html, "html.parser")
    setup = [node.get_text(strip=True) for node in page.select(".comp-augment-priority .augment-tag-name")]
    variants = []
    for card in page.select(".comp-variation-container"):
        row = card.select_one(".comp-diff-row")
        if row is None:
            continue
        sides = {}
        for key, selector in [("out", ".comp-diff-before"), ("in", ".comp-diff-after")]:
            sides[key] = [img["data-champion-apiname"].lower() for img in row.select(selector + " [data-champion-apiname]")]
        if not (sides["out"] or sides["in"]):
            continue
        if any(unit not in units for unit in sides["out"] + sides["in"]):
            raise ValueError("Unknown champion in variation")
        variants.append({"name": card.select_one(".comp-variation-title span").get_text(strip=True),
                         "flex": "comp-diff-row--flex" in row.get("class", []), **sides})
    encounters = list(dict.fromkeys(node.get_text(strip=True) for node in page.select(".wtp-encounter-name")))
    if not page.select_one(".econ-body") and not (setup or variants or encounters):
        raise ValueError("Composition data missing; check source layout")
    return {"setup": setup, "variants": variants, "encounters": encounters}


def main():
    args = argparse.ArgumentParser()
    args.add_argument("--cache", type=Path)
    cache = args.parse_args().cache
    root = Path(__file__).resolve().parents[1] / "dist"
    data = json.loads((root / "data.js").read_text(encoding="utf-8").split(" = ", 1)[1].strip().rstrip(";"))
    rows = []
    for comp in data["entries"]:
        file = cache / ("tftflow-comp-19-" + comp["id"] + ".html") if cache else None
        if file and file.is_file():
            html = file.read_text(encoding="utf-8")
        else:
            with urlopen(Request(comp["url"], headers={"User-Agent": "PrismaticPlaybook/1.0"}), timeout=30) as response:
                html = response.read().decode("utf-8")
            if file:
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_text(html, encoding="utf-8")
        row = extract(html, data["units"])
        rows.append("  " + json.dumps(comp["id"]) + ": " + json.dumps(row, ensure_ascii=False, separators=(",", ":")))
    (root / "comp-notes-data.js").write_text(
        "// Generated from the composition URLs in data.js by tools/refresh_comp_details.py.\n"
        + "window.COMP_NOTES = {\n" + ",\n".join(rows) + "\n};\n", encoding="utf-8")


if __name__ == "__main__":
    main()
