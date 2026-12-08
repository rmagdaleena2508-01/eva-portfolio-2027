"""Get a photo ready for the site.

- Turns it upright (phones store rotation in metadata).
- Shrinks it so the long side is at most 1200px. The full-size original never goes online.
- Saves it as WebP with no metadata at all: no GPS location, camera, date or name.

Usage:  python3 tools/prep_photo.py ~/Desktop/portrait.jpg
Output: images/portrait.webp
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAX_SIDE = 1200
OUT_DIR = Path(__file__).resolve().parent.parent / "images"


def prep(src: Path) -> Path:
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        # Copy only the pixels into a fresh image, so no metadata comes along.
        clean = Image.new(im.mode if im.mode in ("RGB", "RGBA") else "RGB", im.size)
        clean.paste(im.convert(clean.mode))
    OUT_DIR.mkdir(exist_ok=True)
    out = OUT_DIR / (src.stem.lower().replace(" ", "-") + ".webp")
    clean.save(out, "WEBP", quality=82, method=6)
    return out


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for arg in sys.argv[1:]:
        out = prep(Path(arg).expanduser())
        with Image.open(out) as check:
            left = {k: v for k, v in check.info.items() if k in ("exif", "xmp", "icc_profile")}
        print(f"{out}  {check.size[0]}x{check.size[1]}  metadata left: {list(left) or 'none'}")
