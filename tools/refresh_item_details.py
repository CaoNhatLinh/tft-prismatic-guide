"""Export Vietnamese Set 19 item effects, combat stats and recipes."""

import argparse
import html
import json
import re
from decimal import Decimal
from pathlib import Path
from urllib.request import Request, urlopen

from refresh_augment_effects import DIST, SOURCE, format_value, render_curve


ITEM_KINDS = {"gear", "artifact", "emblem", "radiant"}
STAT_LABELS = {
    "ad": "Sức mạnh công kích",
    "ap": "Sức mạnh phép thuật",
    "armor": "Giáp",
    "as": "Tốc độ đánh",
    "critchance": "Tỉ lệ chí mạng",
    "damageamp": "Khuếch đại sát thương",
    "dura": "Chống chịu",
    "health": "Máu",
    "mana": "Năng lượng",
    "manaregen": "Hồi năng lượng",
    "mr": "Kháng phép",
    "omnivamp": "Hút máu toàn phần",
}
STAGE_CURVES = {
    "DA_Artifact_LichBane": "ProcDamage",
    "DA_Artifact_WitsEnd": "OnHitDamage",
    "DA_Swiftstriker19_Emblem": "OnHitTrueDamage",
}
VALUE_TOKEN = re.compile(r"<(TFTCurveTable|TFTAttribute)\b([^>]*)/>", re.I)
AFTER_COMBAT = re.compile(r"TFTItemAttributes\.Stack\d*|TFTCalculationAttributes\.HealthCalc1", re.I)
MATCH_VARIANT = re.compile(
    r"\{(?:ItemTags\.(?:Deathblade\.DeadlierBladeStacks|RabadonsDeathcap\.DeadlierCapsStacks)"
    r"|Augment\.Variant\.HeartofSteel\.Tooltip)\}"
)


def attributes(token):
    return {key.lower(): value for key, value in re.findall(r'(\w+)="([^"]*)"', token[2])}


def value_text(item, token, attrs):
    if token[1].lower() == "tftcurvetable":
        return render_curve(item, attrs)
    value_list = item.get("attributeValues", {}).get(attrs["attributeid"])
    if value_list and len(set(value_list)) == 1:
        return format_value(value_list[0], attrs)
    if "fallbackrow" in attrs:
        return render_curve(item, {**attrs, "row": attrs["fallbackrow"]})
    row = STAGE_CURVES.get(item["apiName"])
    if row:
        points = [value for _, value in item["curveTable"][row]]
        return "–".join(format_value(value, attrs) for value in (min(points), max(points)))
    raise ValueError(f"{item['apiName']}: unrecognized attribute {attrs['attributeid']}")


def description(item):
    text = html.unescape(item["desc"])
    text = MATCH_VARIANT.sub("", text)
    if item["apiName"] == "DA_Artifact_AegisOfDawn":
        text = re.sub(r"bằng <TFTAttribute[^>]*/> Giáp", "dựa trên Giáp", text)
    lines = [line.strip() for line in text.splitlines() if line.strip() and not AFTER_COMBAT.search(line)]
    text = "\n".join(lines)
    text = VALUE_TOKEN.sub(lambda token: value_text(item, token, attributes(token)), text)
    text = re.sub(r"<[^>]+>|</>", "", text)
    text = "\n".join(line.strip() for line in text.splitlines() if line.strip())
    if not text or re.search(r"[<>{}@]|\?%|%%", text):
        raise ValueError(f"{item['apiName']}: incomplete tooltip: {text!r}")
    return text


def stats(item):
    values = []
    for token in VALUE_TOKEN.finditer(html.unescape(item.get("statLine") or "")):
        attrs = attributes(token)
        label = STAT_LABELS[attrs["icon"].split(".")[-1].lower()]
        value = value_text(item, token, attrs)
        values.append([label, value if value.startswith("-") else "+" + value])
    return values


def build(payload):
    meta = payload["_metadata"]
    if meta["set"] != "TFTSet19":
        raise ValueError(f"Unexpected item lookup build: {meta}")
    items = {item["apiName"].lower(): item for item in payload["items"]}
    catalog = (DIST / "catalog-data.js").read_text(encoding="utf-8")
    kinds = tuple(f'["{kind}",' for kind in ITEM_KINDS)
    entries = [json.loads(line.strip().rstrip(",")) for line in catalog.splitlines() if line.lstrip().startswith(kinds)]
    if not entries:
        raise ValueError("The item catalog is empty")

    records = {}
    for kind, item_id, _, _, _, _ in entries:
        if item_id in records:
            raise ValueError(f"Duplicate catalog entry: {item_id}")
        item = items[item_id]
        record = {"effect": description(item)}
        if meta["release"] == "rls-19.1.0.6056524.Set19.Shipping.pbe":
            # Apply the two 19.1c item balance changes to the original Set 19 export.
            hotfix = {
                "da_artifact_goldcollector": ("33% xác suất", "25% xác suất"),
                "tft_emblem_changeme": ("mỗi 10 Năng Lượng", "mỗi 15 Năng Lượng"),
            }.get(item_id)
            if hotfix:
                record["effect"] = record["effect"].replace(*hotfix)
        if bonuses := stats(item):
            record["stats"] = bonuses
        if formula := item["composition"]:
            parts = [part.lower() for part in formula]
            if any(not part.startswith("da_component_") or part not in items for part in parts):
                raise ValueError(f"{item_id}: unknown item components {formula}")
            record["parts"] = [part.removeprefix("da_component_") for part in parts]
        upgrade = (item.get("upgrade") or "").lower()
        if kind == "gear" and upgrade:
            record["radiant"] = upgrade
        records[item_id] = record
    for item_id, record in records.items():
        if radiant := record.get("radiant"):
            if radiant not in records:
                del record["radiant"]
            else:
                records[radiant]["base"] = item_id
    return meta["release"], records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, help="Use a saved Vietnamese Set 19 lookup")
    args = parser.parse_args()
    if args.input:
        raw = args.input.read_bytes()
    else:
        request = Request(SOURCE, headers={"User-Agent": "PrismaticPlaybook/1.0", "Accept": "application/json"})
        with urlopen(request, timeout=40) as response:
            raw = response.read()
    build_id, records = build(json.loads(raw, parse_float=Decimal))
    lines = [
        "// Generated by tools/refresh_item_details.py from the Vietnamese Set 19 client lookup.",
        "window.ITEM_DETAILS = {",
        f"  source: {json.dumps(SOURCE)},",
        f"  build: {json.dumps(build_id)},",
        "  byId: {",
    ]
    lines.extend(f"    {json.dumps(item_id)}: {json.dumps(record, ensure_ascii=False)}," for item_id, record in records.items())
    lines.extend(["  }", "};", ""])
    (DIST / "item-details-data.js").write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print(f"Wrote {len(records)} item details from {build_id}")


if __name__ == "__main__":
    main()
