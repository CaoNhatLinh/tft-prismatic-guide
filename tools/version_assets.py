"""Version local JavaScript and CSS URLs so a release loads matching assets."""

import hashlib
import re
from pathlib import Path


def main():
    root = Path(__file__).resolve().parents[1] / "dist"
    index = root / "index.html"
    original = index.read_text(encoding="utf-8")
    pattern = r'(\b(?:src|href)=")([^"?]+\.(?:js|css))(?:\?[^\"]*)?"'

    def version(match):
        asset = (root / match[2]).resolve()
        if not asset.is_relative_to(root.resolve()) or not asset.is_file():
            raise ValueError(f"Missing local release asset: {match[2]}")
        digest = hashlib.sha256(asset.read_bytes()).hexdigest()[:12]
        return f'{match[1]}{match[2]}?v={digest}"'

    updated, count = re.subn(pattern, version, original)
    if not count:
        raise ValueError("No local JavaScript or CSS assets found")
    if updated != original:
        index.write_text(updated, encoding="utf-8")
    print(f"Verified {count} asset versions; index {'updated' if updated != original else 'unchanged'}")


if __name__ == "__main__":
    main()
