#!/usr/bin/env python3
"""Create reproducible web derivatives from preserved Napse PNG masters.

No source master is modified. All outputs are written to assets/derived/.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageChops

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
OUT = ASSETS / "derived"
OUT.mkdir(parents=True, exist_ok=True)

HERO = ASSETS / "image(6).png"
LOGO = ASSETS / "image(7).png"
WAVES = ASSETS / "Ondas futurísticas em tons de verde.png"

for source in (HERO, LOGO, WAVES):
    if not source.is_file():
        raise FileNotFoundError(source)

def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()

# Character: preserve full resolution and fine alpha details, while feathering
# the left halo and bottom edge into the global page field. Source stays intact.
hero = Image.open(HERO).convert("RGBA")
alpha = hero.getchannel("A")
width, height = hero.size

feather_width = int(width * 0.13)
left_values = []
for x in range(width):
    t = min(1.0, x / max(1, feather_width))
    smooth = t * t * (3 - 2 * t)
    left_values.append(round(255 * smooth))
left_mask = Image.new("L", (width, 1))
left_mask.putdata(left_values)
left_mask = left_mask.resize((width, height))

bottom_start = int(height * 0.90)
bottom_values = []
for y in range(height):
    if y <= bottom_start:
        bottom_values.append(255)
    else:
        t = max(0.0, min(1.0, (height - y) / max(1, height - bottom_start)))
        bottom_values.append(round(255 * t * t * (3 - 2 * t)))
bottom_mask = Image.new("L", (1, height))
bottom_mask.putdata(bottom_values)
bottom_mask = bottom_mask.resize((width, height))

edge_mask = ImageChops.multiply(left_mask, bottom_mask)
alpha = alpha.point(lambda value: 0 if value < 18 else (round((value - 18) * 255 / 237) if value < 70 else value))
alpha = ImageChops.multiply(alpha, edge_mask)
hero.putalpha(alpha)
hero.save(OUT / "hero-character.webp", "WEBP", quality=88, method=6, exact=True)

# Official lockup: trim transparent padding while keeping a small safe margin.
logo = Image.open(LOGO).convert("RGBA")
visible = logo.getchannel("A").point(lambda value: 255 if value > 8 else 0)
bbox = visible.getbbox()
if not bbox:
    raise ValueError("The supplied Napse lockup contains no visible pixels")
pad_x = max(8, int((bbox[2] - bbox[0]) * 0.025))
pad_y = max(8, int((bbox[3] - bbox[1]) * 0.06))
bbox = (
    max(0, bbox[0] - pad_x),
    max(0, bbox[1] - pad_y),
    min(logo.width, bbox[2] + pad_x),
    min(logo.height, bbox[3] + pad_y),
)
logo = logo.crop(bbox)
logo.save(OUT / "brand-lockup.webp", "WEBP", quality=90, method=6, exact=True)

# Original wave art: native aspect and pixel dimensions are preserved.
waves = Image.open(WAVES).convert("RGB")
waves.save(OUT / "waves.webp", "WEBP", quality=92, method=6)

# Social image: a derived crop with the original character, official lockup,
# and short positioning text; never used as a background tile in the webpage.
canvas = Image.new("RGB", (1200, 630), "#081715")
wave_bg = waves.resize((1200, 675), Image.Resampling.LANCZOS).crop((0, 0, 1200, 630))
canvas.paste(wave_bg, (0, 0))
canvas = canvas.convert("RGBA")
overlay = Image.new("RGBA", canvas.size, (8, 23, 21, 55))
canvas = Image.alpha_composite(canvas, overlay)
dark = Image.new("RGBA", canvas.size, (8, 23, 21, 0))
draw = ImageDraw.Draw(dark)
for x in range(1200):
    opacity = int(228 * max(0, 1 - x / 900) ** 1.5)
    draw.line((x, 0, x, 630), fill=(8, 23, 21, opacity))
canvas = Image.alpha_composite(canvas, dark)

character = hero.copy()
character.thumbnail((560, 630), Image.Resampling.LANCZOS)
canvas.alpha_composite(character, (1200 - character.width + 12, 0))
logo_preview = logo.copy()
logo_preview.thumbnail((230, 98), Image.Resampling.LANCZOS)
canvas.alpha_composite(logo_preview, (72, 64))

draw = ImageDraw.Draw(canvas)
font_path = next(
    (candidate for candidate in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf",
    ) if Path(candidate).exists()),
    None,
)
font = ImageFont.truetype(font_path, 56) if font_path else ImageFont.load_default()
small = ImageFont.truetype(font_path, 17) if font_path else ImageFont.load_default()
draw.text((72, 235), "Engenharia de IA", font=font, fill="#FFFFFF")
draw.text((72, 310), "para capacidades", font=font, fill="#B2D6C9")
draw.text((72, 385), "operacionais.", font=font, fill="#B2D6C9")
draw.text((74, 492), "AGENTES  ·  AUTOMAÇÃO  ·  INTEGRAÇÃO", font=small, fill=(235, 246, 241, 220))
canvas.convert("RGB").save(OUT / "og-cover.jpg", "JPEG", quality=84, optimize=True, progressive=True)

# Favicon uses the supplied official emblem crop, not a re-drawn symbol.
raw_logo = Image.open(LOGO).convert("RGBA")
mark = raw_logo.crop((267, 17, 780, 596))
mark.thumbnail((112, 112), Image.Resampling.LANCZOS)
favicon = Image.new("RGBA", (128, 128), (8, 23, 21, 255))
favicon.alpha_composite(mark, ((128 - mark.width) // 2, (128 - mark.height) // 2))
favicon.save(OUT / "favicon.png", optimize=True)

manifest = {
    "brand": "Napse Digital Solutions",
    "sourceRepository": "https://github.com/Napse-Digital/napse-foundations",
    "masters": [
        {"path": "assets/image(6).png", "dimensions": "1024x1536", "role": "supplied hero character master"},
        {"path": "assets/image(7).png", "dimensions": "2048x682", "role": "supplied official horizontal lockup"},
        {"path": "assets/Ondas futurísticas em tons de verde.png", "dimensions": "1672x941", "role": "supplied wave atmosphere master"},
    ],
    "derived": [
        {"path": "assets/hero-character.webp", "role": "full-resolution character with feathered alpha edges"},
        {"path": "assets/brand-lockup.webp", "role": "official lockup with transparent padding cropped"},
        {"path": "assets/waves.webp", "role": "optimized original wave image for hero-only overlay"},
        {"path": "assets/og-cover.jpg", "role": "social sharing image"},
        {"path": "assets/favicon.png", "role": "crop of the official supplied brand emblem"},
    ],
}
(OUT / "asset-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

source_map = {
    HERO: "napse-foundations/assets/image(6).png",
    LOGO: "napse-foundations/assets/image(7).png",
    WAVES: "napse-foundations/assets/Ondas futurísticas em tons de verde.png",
}
checksums = [f"{sha256(source)}  {source_map[source]}" for source in (HERO, LOGO, WAVES)]
(OUT / "SOURCE-CHECKSUMS.sha256.txt").write_text("\n".join(checksums) + "\n", encoding="utf-8")

manifest_lines = ["# Generated asset manifest", "", "Original PNG masters are preserved in the parent assets/ directory.", ""]
for item in sorted(OUT.iterdir()):
    if item.is_file() and item.suffix.lower() in {".webp", ".png", ".jpg", ".jpeg"}:
        with Image.open(item) as image:
            dimensions = f"{image.width}x{image.height}"
        manifest_lines.append(f"- `{item.name}` — {dimensions}, {item.stat().st_size:,} bytes, SHA-256 `{sha256(item)}`")
(OUT / "MANIFEST.md").write_text("\n".join(manifest_lines) + "\n", encoding="utf-8")
print("\n".join(manifest_lines))
