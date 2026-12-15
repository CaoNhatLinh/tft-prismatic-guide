"""Extract the public Set 19 stats from saved DataTFT responses."""

import argparse
import json
import re
import unicodedata
from pathlib import Path


COMP_MATCHES = {
    "academy-vayne-juggernauts": 16422,
    "classical-jhin": 16372,
    "data-vayne-rock-jazz": 16414,
    "dancin-n-prancin-lillia": 16348,
    "edm-jax": 16429,
    "encore-ezreal": 16399,
    "gu-feng": 16367,
    "hyperpop-reroll": 16351,
    "im-a-dj": 16415,
    "ionic-jazz": 16409,
    "ionic-spark": 16396,
    "kda-flex-duo": 16408,
    "k-da-reroll": 16352,
    "malzahar-reroll-3": 16362,
    "rb-jazz-mel-locke-duo": 16413,
    "rock-trickshot": 16416,
    "zeri-fast-9": 16377,
}


def read_response(path):
    response = json.loads(path.read_text(encoding="utf-8-sig"))
    if not response.get("success") and response.get("code") != 1:
        raise ValueError(f"DataTFT response failed: {path}")
    return response["data"]


def fold_name(value):
    decomposed = unicodedata.normalize("NFD", value.lower().replace("đ", "d"))
    return re.sub(r"[^a-z0-9+]", "", "".join(c for c in decomposed if not unicodedata.combining(c)))


def read_augment_tiers(path, catalog):
    snapshot = json.loads(path.read_text(encoding="utf-8-sig"))
    sections = snapshot["sections"][:5]
    if len(sections) != 5 or "VERIFIED" not in snapshot["start"]:
        raise ValueError("Expected the five verified DataTFT augment tier groups")
    entries = [json.loads(line.strip().rstrip(",")) for line in catalog.read_text(encoding="utf-8").splitlines()
               if line.lstrip().startswith('["augment",')]
    by_name = {}
    for _, item_id, name, translated, _, _ in entries:
        for label in {fold_name(name), fold_name(translated)}:
            by_name.setdefault(label, []).append((item_id, name))
    ranks = {}
    for rank, section in zip("SABCD", sections):
        for name, image in section["buttons"]:
            matches = by_name.get(fold_name(name), [])
            icon = fold_name(Path(image).stem)
            # The catalog's silver Blind Box is the PlusPlus variant using the Bargain Bin icon.
            if matches == [("da_blindboxplusplus1", "Blind Box")] and "bargainbin" not in icon:
                continue
            if len(matches) > 1:
                matches = [(item_id, english) for item_id, english in matches if fold_name(english) in icon]
            if len(matches) != 1:
                continue
            item_id = matches[0][0]
            if item_id in ranks and ranks[item_id] != rank:
                raise ValueError(f"Conflicting DataTFT tiers for {item_id}")
            ranks[item_id] = rank
    return ranks


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--teams", type=Path, required=True)
    parser.add_argument("--equipment", type=Path, required=True)
    parser.add_argument("--augment-tiers", type=Path)
    parser.add_argument("--keep-augment-tiers", action="store_true",
                        help="Keep the existing verified augment snapshot and its patch/date")
    parser.add_argument("--patch", required=True)
    parser.add_argument("--rank", required=True)
    parser.add_argument("--augment-patch")
    parser.add_argument("--date", required=True)
    parser.add_argument("--output", type=Path, default=Path("dist/datatft-data.js"))
    args = parser.parse_args()
    if bool(args.augment_tiers) == args.keep_augment_tiers:
        parser.error("Choose --augment-tiers or --keep-augment-tiers")

    previous = None
    if args.keep_augment_tiers:
        previous = json.loads(args.output.read_text(encoding="utf-8").split(" = ", 1)[1].rstrip(";\n"))

    teams = read_response(args.teams)
    equipment = read_response(args.equipment)
    unit_ids = {hero["id"]: hero["key"].lower() for row in teams["list"] for hero in row.get("heros", [])}
    teams_by_id = {row["id"]: row for row in teams["list"]}

    snapshot = {
        "patch": args.patch,
        "rank": args.rank,
        "augmentPatch": previous["augmentPatch"] if previous else args.augment_patch or args.patch,
        "augmentDate": previous.get("augmentDate", previous["date"]) if previous else args.date,
        "date": args.date,
        "compBase": int(teams["count"]),
        "itemBase": int(equipment["base"]["count"]),
        "comps": {},
        "items": {},
        "augmentTiers": previous["augmentTiers"] if previous else
            read_augment_tiers(args.augment_tiers, args.output.parent / "catalog-data.js"),
    }
    for comp, source_id in COMP_MATCHES.items():
        row = teams_by_id[source_id]
        if row["tier"] not in {"S", "A", "B", "C", "D"} or any(row[field] is None for field in ("place", "top4", "won")):
            raise ValueError(f"Missing tier or match statistics for {comp}")
        snapshot["comps"][comp] = {
            "tier": row["tier"], "place": row["place"], "top4": row["top4"], "won": row["won"],
            "units": [hero["key"].lower() for hero in row["heros"]],
        }

    for row in equipment["equips"]:
        snapshot["items"][row["key"].lower()] = {
            "count": row["count"], "place": row["place"], "top4": row["top4"], "won": row["won"],
            "units": [unit_ids[key] for key in row.get("heros", []) if key in unit_ids],
        }

    output = "// Generated by tools/refresh_datatft_snapshot.py.\nwindow.DATATFT_STATS = "
    args.output.write_text(output + json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"{len(snapshot['comps'])} team comparisons, {len(snapshot['items'])} equipment rows, "
          f"{len(snapshot['augmentTiers'])} augment tiers")


if __name__ == "__main__":
    main()
