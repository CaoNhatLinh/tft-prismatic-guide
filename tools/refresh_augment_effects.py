"""Build the Vietnamese augment descriptions from the Set 19 PBE client lookup."""
import argparse
import html
import json
import re
from collections import defaultdict
from decimal import Decimal
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.request import Request, urlopen


DIST = Path(__file__).resolve().parents[1] / "dist"
SOURCE = "https://data.metatft.com/lookups/TFTSet19_latest_vi_vn.json"
RARITIES = {1: "Silver", 2: "Gold", 3: "Prismatic"}
# The same Riot API name can belong to several variants. Also check title and rarity.
ID_ALIASES = {
    "da_blindboxplusplus": "da_vipaccessplusplus",
    "da_blindboxiiplus": "da_vipaccessiiplus",
    "da_bundleoshroomssilver": "da_bundleoshrooms",
    "da_bundleoshroomsgold": "da_bundleoshrooms",
    "da_critquintessenceplus": "da_critquintessence",
    "da_feelingluckyplus": "da_feelinglucky",
    "da_gaingoldplus": "da_gaingold",
    "da_keepingtempo": "da_steamroll",
    "da_knowledgedownloadi": "da_knowledgedownload",
    "da_knowledgedownloadii": "da_gaingold",
    "da_strangeduet": "da_dangerousduet",
    "da_strangeduetii": "da_dangerousduetii",
    "da_strangeduetiii": "da_dangerousduetiii",
}


def curve_text(item, match):
    attrs = dict(re.findall(r'(\w+)="([^"]*)"', match[1]))
    return render_curve(item, attrs)


def render_curve(item, attrs):
    row = attrs["row"]
    values = item["curveValues"].get(row) or item["curveTable"].get(row)
    if not values:
        raise ValueError(f"{item['apiName']}: missing curve {row}")
    by_column = dict(values)
    if "column" in attrs:
        value = by_column[int(attrs["column"])]
    elif len(set(by_column.values())) == 1:
        value = next(iter(by_column.values()))
    else:
        raise ValueError(f"{item['apiName']}: ambiguous column for {row}")

    return format_value(value, attrs)


def format_value(value, attrs):
    value = Decimal(value)
    mode = attrs.get("format", "").lower()
    if mode in ("p", "percent"):
        value *= 100
    elif mode == "percentminusone":
        value = (value - 1) * 100
    elif mode == "invertedpercent":
        value = (1 - value) * 100
    elif mode:
        raise ValueError(f"{item['apiName']}: unknown number format {mode}")
    if "precision" in attrs:
        value = value.quantize(Decimal(1).scaleb(-int(attrs["precision"])))
    return format(value.normalize(), "f").replace(".", ",") + ("%" if mode else "")


def effect_text(item):
    key = item["apiName"]
    text = html.unescape(item["desc"])
    if key == "DA_19_PyramidScheme_Level7" and not (
        item["curveValues"].get("GoldStolen") or item["curveTable"].get("GoldStolen")
    ):
        # The tooltip names GoldStolen; this release only supplies a different curve.
        unresolved = '<TFTCurveTable row="GoldStolen"/> '
        if unresolved in text:
            text = text.replace(unresolved, "") + "\n\nSố vàng cụ thể ở cấp 7 chưa được xác nhận."
    if key == "DA_WovenMagic":
        # The numerator is the player's live progress, not the static reward cap.
        text = text.replace('<TFTAttribute attributeId="TFTCalculationAttributes.GenericCalc1"/>/', "")
    # These tokens display the current player's reward or chosen trait in a match.
    text = re.sub(r"\{Augment\.Variant\.(?:MagicRoll\.Reward|SlightlyMagicRoll\.Reward|WeStickTogether\.(?:Tooltip|Trait))\}", "", text)
    text = re.sub(r"<TFTCurveTable\b([^>]*)/>", lambda match: curve_text(item, match), text)
    text = re.sub(r"<(?:rules|keyword)>|</>", "", text, flags=re.I)
    text = "\n".join(line.strip() for line in text.splitlines() if line.strip())
    if not text or re.search(r"[<>{}@]|TFT(?:CurveTable|Attribute)|\?%|%%", text):
        raise ValueError(f"{key}: incomplete tooltip: {text!r}")
    if not re.search(r"[ăâđêôơưĂÂĐÊÔƠƯ\u1ea0-\u1ef9]", text):
        raise ValueError(f"{key}: expected a Vietnamese tooltip: {text!r}")
    return text


def build(payload):
    meta = payload["_metadata"]
    if meta["set"] != "TFTSet19" or meta["patch"] != "pbe":
        raise ValueError(f"Unexpected lookup build: {meta}")
    source_items = defaultdict(list)
    for item in payload["augments"]:
        source_items[item["apiName"].lower()].append(item)
    catalog = (DIST / "catalog-data.js").read_text(encoding="utf-8")
    rows = [json.loads(line.strip().rstrip(",")) for line in catalog.splitlines()
            if line.lstrip().startswith('["augment",')]
    if not rows:
        raise ValueError("No augments found in catalog-data.js")
    by_id = {}
    for _, local_id, title, _, _, rarity in rows:
        if not local_id.endswith(str(rarity)) or local_id in by_id:
            raise ValueError(f"{local_id}: unexpected catalog ID")
        base_id = local_id[:-1]
        candidates = source_items[ID_ALIASES.get(base_id, base_id)]
        candidates = [item for item in candidates if item["rarity"] == RARITIES[rarity]
                      and item["en_name"].casefold() == title.casefold()]
        if len(candidates) != 1:
            raise ValueError(f"{local_id}: expected one source for {title}, found {len(candidates)}")
        by_id[local_id] = effect_text(candidates[0])
    if meta["release"] == "rls-19.1.0.6056524.Set19.Shipping.pbe":
        # Riot 19.1c lists live balance details missing from the Vietnamese export.
        by_id["da_renekton19_heroaugment2"] += "\nNội tại cho Renekton 9% SMCK mỗi giây."
        heartsteel = ("\nNgưỡng nhiệm vụ xếp hạng: chặn 130.000 sát thương, gây 125.000 sát thương vật lý "
                      "hoặc 75.000 sát thương phép, tùy nhiệm vụ được chọn. Trong Cặp Đôi Hoàn Hảo, "
                      "hai ngưỡng thay đổi là chặn 185.000 sát thương hoặc gây 100.000 sát thương phép.")
        for local_id in ("da_19_heartsteelprismatictour3", "da_19_heartsteelprismatictourplus3"):
            by_id[local_id] += heartsteel
    return {"source": SOURCE, "locale": "vi_VN", "build": meta["release"],
            "generated": meta["generated"], "byId": by_id}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, help="Read a saved Vietnamese Set 19 lookup instead of downloading it")
    args = parser.parse_args()
    if args.input:
        content = args.input.read_bytes()
    else:
        request = Request(SOURCE, headers={"User-Agent": "PrismaticPlaybook/1.0", "Accept": "application/json"})
        with urlopen(request, timeout=40) as response:
            content = response.read()
    result = build(json.loads(content, parse_float=Decimal))
    data = json.dumps(result, ensure_ascii=False, indent=2)
    with NamedTemporaryFile("w", dir=DIST, delete=False, encoding="utf-8", newline="\n") as output:
        output.write("// Generated by tools/refresh_augment_effects.py\nwindow.AUGMENT_EFFECTS = " + data + ";\n")
    Path(output.name).replace(DIST / "augment-effects.js")
    print(f"Wrote {len(result['byId'])} augment effects from {result['build']}")


if __name__ == "__main__":
    main()
