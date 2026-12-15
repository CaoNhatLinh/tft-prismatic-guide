"""Refresh existing artifact holder samples from TFT Ninja's rendered item pages.

Requires beautifulsoup4. Cache one run separately; never reuse an older patch cache.
An incomplete or wrong-patch scan leaves the published dataset unchanged.
"""
import argparse
import concurrent.futures
import json
from pathlib import Path
import re
import urllib.request

from bs4 import BeautifulSoup


ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "dist/artifact-build-data.js"


def read_assignment(path):
    text = path.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"):text.rindex("}") + 1])


def render(data):
    metadata = {key: value for key, value in data.items() if key != "byItem"}
    header = json.dumps(metadata, ensure_ascii=False, indent=2).rstrip()[:-1].rstrip()
    rows = ["    " + json.dumps(key) + ": " + json.dumps(row, ensure_ascii=False, separators=(",", ":"))
            for key, row in data["byItem"].items()]
    return ("// TFT Ninja artifact holder samples; patch and capture date are separate metadata.\n"
            "// At least 500 observed boards and negative placement delta; association is not a complete build.\n"
            "window.TFT_ARTIFACT_BUILDS = " + header + ',\n  "byItem": {\n' +
            ",\n".join(rows) + "\n  }\n};\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--patch", required=True)
    parser.add_argument("--date", required=True, help="Capture date in DD/MM/YYYY; not source modification time")
    parser.add_argument("--cache", type=Path, required=True)
    args = parser.parse_args()
    if not re.fullmatch(r"\d{2}/\d{2}/\d{4}", args.date):
        parser.error("--date must use DD/MM/YYYY")
    args.cache.mkdir(parents=True, exist_ok=True)
    original = read_assignment(TARGET)
    units = read_assignment(ROOT / "dist/data.js")["units"]

    def fetch(entry):
        key, row = entry
        cache = args.cache / ("ninja-" + key + ".html")
        raw = cache.read_bytes() if cache.exists() else urllib.request.urlopen(
            urllib.request.Request(row["url"], headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read()
        cache.write_bytes(raw)
        soup = BeautifulSoup(raw, "html.parser")
        picker = soup.select_one("#item-patch")
        selected = (picker.select_one("option[selected]") or picker.select_one("option")) if picker else None
        if not selected or selected.get("value") != args.patch:
            raise ValueError(key + ": requested patch is not the selected source patch")
        holders = []
        seen = set()
        script = soup.find("script", id="holders-data")
        if script is None:
            raise ValueError(key + ": missing rendered holder data")
        source_rows = json.loads(script.text)
        rare = soup.find("script", id="rare-holders-data")
        if rare:
            source_rows += json.loads(rare.text)
        for source in source_rows:
            unit = source["unitId"].lower()
            if (unit in seen or unit not in units or source["games"] < 500 or
                    source.get("delta") is None or source["delta"] >= 0):
                continue
            seen.add(unit)
            holders.append({"unit": unit, "source": "ninja", "sample": source["games"],
                            "avg": source["avgPlacement"], "delta": source["delta"],
                            "top4": round(source["top4Rate"] * 100, 2)})
        holders.sort(key=lambda row: (row["delta"], -row["sample"]))
        return key, {"url": row["url"], "holders": holders}

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        rows = list(pool.map(fetch, original["byItem"].items()))
    data = {**original, "statsPatch": args.patch, "checked": args.date,
            "sources": {**original["sources"], "ninja": {**original["sources"]["ninja"], "patch": args.patch}},
            "byItem": dict(rows)}
    TARGET.write_text(render(data), encoding="utf-8")
    print(f"Updated {len(rows)} artifacts / {sum(len(row['holders']) for _, row in rows)} holder samples ({args.patch})")


if __name__ == "__main__":
    main()
