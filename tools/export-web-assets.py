#!/usr/bin/env python3
"""Generate reproducible, non-destructive web derivatives from Napse brand masters.

The original PNG files are never modified. All generated files go to assets/derived/.
"""
from __future__ import annotations

import hashlib
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
OUT = ASSETS / "derived"
OUT.mkdir(parents=True, exist_ok=True)

HERO = ASSETS / "image(6).png"
LOGO = ASSETS / "image(7).png"
WAVES = ASSETS / "Ondas futurísticas em tons de verde.png"

for p in (HERO, LOGO, WAVES):
    if not p.is_file():
        raise FileNotFoundError(p)

def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

# Hero: retain full composition and alpha. The source master is untouched.
hero = Image.open(HERO).convert("RGBA")
hero.save(OUT / "hero-character.webp", "WEBP", quality=88, method=6, exact=True)

# Brand lockup: remove only fully transparent padding, not any visible artwork.
logo = Image.open(LOGO).convert("RGBA")
alpha = logo.getchannel("A")
bbox = alpha.getbbox()
if bbox:
    logo = logo.crop(bbox)
logo.save(OUT / "brand-lockup.webp", "WEBP", quality=92, method=6, exact=True)

# Wave source: preserve native aspect ratio and the original pixel dimensions.
waves = Image.open(WAVES).convert("RGB")
waves.save(OUT / "waves.webp", "WEBP", quality=84, method=6)

# Social cover: crop the wave artwork to 1200x630, then place the original
# character and the official lockup over the same atmosphere.
cover_size = (1200, 630)
cover = ImageOps.fit(waves, cover_size, method=Image.Resampling.LANCZOS, centering=(0.56, 0.52)).convert("RGBA")
tint = Image.new("RGBA", cover_size, (8, 23, 21, 72))
cover = Image.alpha_composite(cover, tint)
char = Image.open(HERO).convert("RGBA")
target_h = 560
target_w = round(char.width * target_h / char.height)
char = char.resize((target_w, target_h), Image.Resampling.LANCZOS)
cover.alpha_composite(char, (cover_size[0] - target_w + 46, 70))
mark = Image.open(LOGO).convert("RGBA")
bbox = mark.getchannel("A").getbbox()
if bbox:
    mark = mark.crop(bbox)
mark_w = 270
mark = mark.resize((mark_w, round(mark.height * mark_w / mark.width)), Image.Resampling.LANCZOS)
cover.alpha_composite(mark, (54, 54))
cover.convert("RGB").save(OUT / "og-cover.jpg", "JPEG", quality=88, optimize=True, progressive=True)

# Favicon: isolate the emblem at the left of the horizontal lockup and place it
# on the brand's Deep Forest field. The original lockup is preserved.
raw_logo = Image.open(LOGO).convert("RGBA")
icon_crop = raw_logo.crop((0, 0, int(raw_logo.width * 0.24), raw_logo.height))
icon_bbox = icon_crop.getchannel("A").getbbox()
if icon_bbox:
    icon_crop = icon_crop.crop(icon_bbox)
icon_crop.thumbnail((76, 76), Image.Resampling.LANCZOS)
fav = Image.new("RGBA", (96, 96), (8, 23, 21, 255))
x = (96 - icon_crop.width) // 2
y = (96 - icon_crop.height) // 2
fav.alpha_composite(icon_crop, (x, y))
fav.save(OUT / "favicon.png", optimize=True)

lines = ["# Generated asset manifest", "", "Original masters are preserved in the parent assets/ directory.", ""]
for p in sorted(OUT.iterdir()):
    if p.is_file():
        with Image.open(p) as im:
            dims = f"{im.width}x{im.height}"
        lines.append(f"- `{p.name}` — {dims}, {p.stat().st_size:,} bytes, SHA-256 `{sha256(p)}`")
(OUT / "MANIFEST.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("\n".join(lines))
