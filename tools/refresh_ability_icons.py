"""Export the Set 19 combat ability icons using MetaTFT's game asset lookup."""

import io
import json
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote
from urllib.request import Request, urlopen

from PIL import Image

from refresh_augment_effects import DIST, SOURCE


ICON_SOURCE = "https://cdn.metatft.com/file/metatft/champions"


def read_url(url):
    request = Request(url, headers={"User-Agent": "Prismatic Playbook"})
    with urlopen(request, timeout=20) as response:
        return response.read()


def ability_icon(unit_id, icon_name):
    url = f"{ICON_SOURCE}/{quote(icon_name.lower())}.png"
    source = read_url(url)
    output = io.BytesIO()
    with Image.open(io.BytesIO(source)) as icon:
        if icon.format != "PNG" or min(icon.size) < 32:
            raise ValueError(f"Unexpected ability icon for {unit_id}: {icon.format} {icon.size}")
        if max(icon.size) > 128:
            icon.thumbnail((128, 128), Image.Resampling.LANCZOS)
        icon.save(output, "WEBP", lossless=True, method=6)
    return unit_id, output.getvalue()


def main():
    lookup = json.loads(read_url(SOURCE))
    if lookup["_metadata"]["set"] != "TFTSet19":
        raise ValueError("The lookup must contain Set 19 champion data")
    by_id = {unit["apiName"].lower(): unit for unit in lookup["units"]}
    data = (DIST / "data.js").read_text(encoding="utf-8")
    unit_ids = json.JSONDecoder().raw_decode(data[data.index("{"):])[0]["units"]
    sources = {unit_id: (by_id.get(unit_id, {}).get("ability") or {}).get("icon") for unit_id in unit_ids}
    missing = [unit_id for unit_id, icon_name in sources.items() if not icon_name]
    if missing:
        raise ValueError(f"Missing ability icon for: {', '.join(missing)}")

    with ThreadPoolExecutor(max_workers=12) as pool:
        jobs = [pool.submit(ability_icon, unit_id, icon_name) for unit_id, icon_name in sources.items()]
        results = [job.result() for job in jobs]
    output = DIST / "assets" / "abilities"
    output.mkdir(exist_ok=True)
    for unit_id, image in results:
        (output / f"{unit_id}.webp").write_bytes(image)

    print(f"Exported {len(results)} Set 19 ability icons from {ICON_SOURCE}")


if __name__ == "__main__":
    main()
