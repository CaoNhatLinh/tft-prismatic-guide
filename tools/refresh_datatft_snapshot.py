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


COMP_ADDITIONS_19_2 = {
    "academy-ashe-lulu": 16417,
    "academy-samira-qiyana": 16423,
    "academy-senna-amumu": 16412,
    "academy-vayne-graves": 16371,
    "ahri-lv8": 16418,
    "heartsteel-flex": 16370,
    "jazz-kayle": 16402,
    "malou-ahri": 16430,
    "trickshot-draven": 16365,
}

COMP_VARIANTS_19_2 = {
    "academy-samira-qiyana": "Ấn Ngoại Đạo trên Ekko",
    "gu-feng": "Xayah và Ngộ Không với khung Jazz ở cấp 8",
    "heartsteel-flex": "Ấn Heartsteel trên Leona",
}

COMP_ADDITIONS_19_2B = {
    "academy-true-damage-cashout": 16373,
    "bardxophone": 16436,
    "draven-viego": 16407,
    "heartsteel-flex": 16419,
    "pentakill": 16427,
}

COMP_VARIANTS_19_2B = {
    **COMP_VARIANTS_19_2,
    "academy-true-damage-cashout": "Yasuo và Akali cùng Leona, Vi và Pyke ở cấp 9",
    "draven-viego": "Draven và Viego cùng Garen ở cấp 7",
    "heartsteel-flex": "Bàn Aphelios ở cấp 9 thêm Nunu & Willump",
    "pentakill": "Mordekaiser cùng Nidalee, Mel và Rell ở cấp 9",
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


def read_comp_stats(teams, patch):
    matches = COMP_MATCHES.copy()
    variants = {}
    if patch in {"19.2", "19.2b"}:
        del matches["rock-trickshot"]
        matches.update(COMP_ADDITIONS_19_2)
        variants = COMP_VARIANTS_19_2
    if patch == "19.2b":
        matches.update(COMP_ADDITIONS_19_2B)
        variants = COMP_VARIANTS_19_2B

    rows = {row["id"]: row for row in teams["list"] if row.get("heros")}
    comps = {}
    for comp, source_id in sorted(matches.items()):
        row = rows.get(source_id)
        if row is None:
            raise ValueError(f"Missing DataTFT board {source_id} for {comp}")
        if row["tier"] not in {"S", "A", "B", "C", "D"} or any(row[field] is None for field in ("place", "top4", "won")):
            raise ValueError(f"Missing tier or match statistics for {comp}")
        comps[comp] = {
            "tier": row["tier"],
            "place": row["place"],
            "top4": row["top4"],
            "won": row["won"],
            "units": [hero["key"].lower() for hero in row["heros"]],
            "sourceId": source_id,
            "sourceTitle": row["title"],
        }
        if comp in variants:
            comps[comp]["variant"] = variants[comp]
    return comps


def read_snapshot(path):
    script = path.read_text(encoding="utf-8")
    return json.loads(script.split(" = ", 1)[1].rstrip(";\n"))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--teams", type=Path, required=True)
    parser.add_argument("--equipment", type=Path)
    parser.add_argument("--hero-catalog", type=Path, help="Public DataTFT Set 19 game catalog (heros19)")
    parser.add_argument("--comps-only", action="store_true",
                        help="Refresh team stats while preserving the saved item and augment snapshots")
    parser.add_argument("--augment-tiers", type=Path)
    parser.add_argument("--keep-augment-tiers", action="store_true",
                        help="Keep the existing verified augment snapshot and its patch/date")
    parser.add_argument("--patch", required=True)
    parser.add_argument("--rank", required=True)
    parser.add_argument("--augment-patch")
    parser.add_argument("--date", required=True)
    parser.add_argument("--output", type=Path, default=Path("dist/datatft-data.js"))
    args = parser.parse_args()
    if args.comps_only:
        if args.equipment or args.hero_catalog or args.augment_tiers or args.augment_patch or args.keep_augment_tiers:
            parser.error("Use --comps-only without item or augment options")
    elif not args.equipment:
        parser.error("Provide --equipment or use --comps-only")
    elif bool(args.augment_tiers) == args.keep_augment_tiers:
        parser.error("Choose --augment-tiers or --keep-augment-tiers")

    teams = read_response(args.teams)
    comp_snapshot = {
        "compPatch": args.patch,
        "compDate": args.date,
        "compRank": args.rank,
        "compDays": teams.get("rosterSnapshot", {}).get("days", 5),
        "compBase": int(teams["count"]),
        "comps": read_comp_stats(teams, args.patch),
    }
    if args.comps_only:
        snapshot = {**read_snapshot(args.output), **comp_snapshot}
    else:
        snapshot = read_full_snapshot(args, teams, comp_snapshot)

    output = "// Generated by tools/refresh_datatft_snapshot.py.\nwindow.DATATFT_STATS = "
    args.output.write_text(output + json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"{len(snapshot['comps'])} team comparisons, {len(snapshot['items'])} equipment rows, "
          f"{len(snapshot['augmentTiers'])} augment tiers")


def read_full_snapshot(args, teams, comp_snapshot):
    previous = read_snapshot(args.output) if args.keep_augment_tiers else None
    equipment = read_response(args.equipment)
    unit_ids = {str(hero["id"]): hero["key"].lower() for row in teams["list"] for hero in row.get("heros", [])}
    if args.hero_catalog:
        heroes = json.loads(args.hero_catalog.read_text(encoding="utf-8-sig"))["heros19"]
        # The team feed uses the site's IDs for Ahri and Seraphine. Fill gaps only.
        for hero in heroes:
            unit_ids.setdefault(str(hero["chessId"]), hero["key"].lower())
    snapshot = {
        "patch": args.patch,
        "rank": args.rank,
        "augmentPatch": previous["augmentPatch"] if previous else args.augment_patch or args.patch,
        "augmentDate": previous.get("augmentDate", previous["date"]) if previous else args.date,
        "date": args.date,
        **comp_snapshot,
        "itemBase": int(equipment["base"]["count"]),
        "items": {},
        "augmentTiers": previous["augmentTiers"] if previous else
            read_augment_tiers(args.augment_tiers, args.output.parent / "catalog-data.js"),
    }

    for row in equipment["equips"]:
        holders = [str(key) for key in row.get("heros", [])]
        if args.hero_catalog and any(key not in unit_ids for key in holders):
            raise ValueError(f"Unknown champion in equipment stats for {row['key']}")
        snapshot["items"][row["key"].lower()] = {
            "count": row["count"], "place": row["place"], "top4": row["top4"], "won": row["won"],
            "units": [unit_ids[key] for key in holders if key in unit_ids],
        }
    return snapshot


if __name__ == "__main__":
    main()
