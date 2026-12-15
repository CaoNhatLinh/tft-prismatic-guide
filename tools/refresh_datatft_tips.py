"""Build reviewed Set 19 TFT PC tip summaries from a saved public findTips response.

The editorial notes must match the source description hash. New/changed tips stop
the import until reviewed; a changed source is never silently relabelled current.
"""
import argparse
import hashlib
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--date", required=True, help="Capture date in DD/MM/YYYY")
    args = parser.parse_args()
    source = json.loads(args.input.read_text(encoding="utf-8"))
    if source.get("code") != 1 or not source.get("success"):
        raise ValueError("The public response did not succeed")
    rows = source["data"]["list"]
    notes = json.loads((ROOT / "tools/data/datatft-tip-notes.json").read_text(encoding="utf-8"))
    if not rows or len({row["id"] for row in rows}) != len(rows):
        raise ValueError("Empty or duplicate source tips")
    entries = []
    for row in rows:
        note = notes.get(str(row["id"]))
        digest = hashlib.sha256(row["description"].encode("utf-8")).hexdigest()
        if not note or note.get("sourceHash") != digest:
            raise ValueError(f"Review the new/changed source tip {row['id']} before publishing")
        entries.append({"id": row["id"], "title": note["title"], "status": note["status"],
                        "categories": row["type"].split(","), "body": note["body"],
                        **({"note": note["note"]} if note.get("note") else {}),
                        "sourceUpdated": row["updateTime"],
                        "important": bool(row.get("vipStatus")),
                        "entities": [{"type": label["type"], "key": label["key"].lower()}
                                     for label in row["labels"]]})
    data = {"season": 19, "platform": "TFT PC", "checked": args.date,
            "source": "https://www.datatft.com/tip?lang=vn&season=19&platform=1",
            "sourceCount": len(rows), "latestSourceUpdate": max(row["updateTime"] for row in rows),
            "entries": entries}
    output = ROOT / "dist/datatft-tips-data.js"
    output.write_text("// Reviewed factual summaries; source dates are not patch-release dates.\n"
                      "// DataTFT's public 'must learn' filter is named vipStatus in its response.\n"
                      "window.TFT_DATATFT_TIPS = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Updated {len(entries)} reviewed TFT PC / Set 19 source tips")


if __name__ == "__main__":
    main()
