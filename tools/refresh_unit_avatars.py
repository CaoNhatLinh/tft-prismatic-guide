"""Export the Riot Data Dragon square champion icons used in the guide."""

import argparse
import io
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen

from PIL import Image


DIST = Path(__file__).resolve().parents[1] / "dist"
DATA_DRAGON = "https://ddragon.leagueoflegends.com/cdn"


def read_url(url):
    with urlopen(url, timeout=30) as response:
        return response.read()


def avatar(base, unit_id, filename):
    source = read_url(f"{base}/img/tft-champion/{quote(filename)}")
    output = io.BytesIO()
    with Image.open(io.BytesIO(source)) as icon:
        if icon.format != "PNG" or icon.width != icon.height or icon.width < 64:
            raise ValueError(f"Unexpected Riot icon for {unit_id}: {icon.format} {icon.size}")
        icon.save(output, "WEBP", lossless=True, method=6)
    return unit_id, output.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--version", default="16.24.1", help="Riot CDN version with Set 19 champion data")
    args = parser.parse_args()
    base = f"{DATA_DRAGON}/{args.version}"
    champions = json.loads(read_url(f"{base}/data/en_US/tft-champion.json"))["data"]
    by_id = {record["id"].lower(): record for record in champions.values()}

    data = (DIST / "data.js").read_text(encoding="utf-8")
    unit_ids = json.JSONDecoder().raw_decode(data[data.index("{"):])[0]["units"]
    missing = [unit_id for unit_id in unit_ids if not by_id.get(unit_id, {}).get("image", {}).get("icon")]
    if missing:
        raise ValueError(f"Data Dragon {args.version} has no square icon for: {', '.join(missing)}")

    with ThreadPoolExecutor(max_workers=10) as pool:
        jobs = [pool.submit(avatar, base, unit_id, by_id[unit_id]["image"]["icon"]) for unit_id in unit_ids]
        results = [job.result() for job in jobs]

    output = DIST / "assets" / "avatars"
    output.mkdir(exist_ok=True)
    for unit_id, icon in results:
        (output / f"{unit_id}.webp").write_bytes(icon)

    print(f"Exported {len(results)} square Riot icons from Data Dragon {args.version}")


if __name__ == "__main__":
    main()
