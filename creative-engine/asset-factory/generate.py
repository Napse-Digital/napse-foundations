#!/usr/bin/env python3
"""Generate editable Napse SVG assets without network access or paid APIs."""
from __future__ import annotations
import argparse
from pathlib import Path

C = {
    "deep": "#081715", "emerald": "#1E443A", "forest": "#305B4F",
    "muted": "#556A65", "sage": "#6D9E8F", "mint": "#9BC7B8",
    "pale": "#B2D6C9", "accent": "#348C6F", "canvas": "#F0F4F2",
    "white": "#FFFFFF", "ink": "#10201C", "body": "#53615C",
    "line": "#DCE7E2",
}

def svg_wrap(w: int, h: int, body: str, defs: str = "") -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
<defs>{defs}</defs>{body}</svg>'''

def palette_board() -> str:
    names = [("Deep Forest","deep"),("Dark Emerald","emerald"),("Forest","forest"),
             ("Muted Green","muted"),("Sage","sage"),("Mint","mint"),
             ("Pale Mint","pale"),("Accent","accent"),("Canvas","canvas"),
             ("White","white"),("Ink","ink"),("Body","body"),("Muted","muted"),("Line","line")]
    body = f'<rect width="1600" height="1000" fill="{C["deep"]}"/>'
    body += f'<text x="90" y="105" fill="{C["pale"]}" font-family="Manrope,Arial" font-size="22" letter-spacing="5">NAPSE / CREATIVE ENGINE</text>'
    body += f'<text x="90" y="190" fill="{C["white"]}" font-family="Manrope,Arial" font-size="64" font-weight="700">Color is a system.</text>'
    body += f'<text x="92" y="238" fill="{C["mint"]}" font-family="Inter,Arial" font-size="22">Official palette · Design Kit v1 · Do not alter</text>'
    for i,(name,key) in enumerate(names):
        col=i%4; row=i//4; x=90+col*365; y=310+row*165
        body += f'<rect x="{x}" y="{y}" width="320" height="105" rx="14" fill="{C[key]}" stroke="{C["pale"]}" stroke-opacity=".18"/>'
        body += f'<text x="{x}" y="{y+135}" fill="{C["white"]}" font-family="Inter,Arial" font-size="19">{name}</text>'
        body += f'<text x="{x+320}" y="{y+135}" text-anchor="end" fill="{C["mint"]}" font-family="monospace" font-size="17">{C[key]}</text>'
    return svg_wrap(1600,1000,body)

def organic_field() -> str:
    defs=f'''<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{C["deep"]}"/><stop offset=".55" stop-color="{C["emerald"]}"/><stop offset="1" stop-color="{C["deep"]}"/></linearGradient>
<radialGradient id="glow"><stop stop-color="{C["mint"]}" stop-opacity=".42"/><stop offset="1" stop-color="{C["accent"]}" stop-opacity="0"/></radialGradient>
<filter id="blur"><feGaussianBlur stdDeviation="42"/></filter></defs>'''
    body=f'<rect width="1800" height="1100" fill="url(#bg)"/>'
    body+='<ellipse cx="1200" cy="350" rx="520" ry="330" fill="url(#glow)" filter="url(#blur)"/>'
    paths=[
      "M-100 760 C260 430 470 980 850 660 S1430 230 1900 480",
      "M-120 900 C260 570 500 1080 900 760 S1470 360 1920 620",
      "M-80 600 C300 280 540 820 930 520 S1500 120 1880 350",
      "M-100 1040 C300 720 600 1180 980 900 S1510 520 1920 800",
    ]
    for i,p in enumerate(paths):
        body+=f'<path d="{p}" fill="none" stroke="{C["mint"] if i%2==0 else C["sage"]}" stroke-opacity="{.28-i*.035}" stroke-width="{2+i}"/>'
    body+=f'<circle cx="1200" cy="350" r="210" fill="none" stroke="{C["pale"]}" stroke-opacity=".12"/>'
    body+=f'<circle cx="1200" cy="350" r="280" fill="none" stroke="{C["pale"]}" stroke-opacity=".08"/>'
    return svg_wrap(1800,1100,body,defs)

def social_template() -> str:
    defs=f'''<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{C["deep"]}"/><stop offset="1" stop-color="{C["emerald"]}"/></linearGradient>
<radialGradient id="r"><stop stop-color="{C["accent"]}" stop-opacity=".65"/><stop offset="1" stop-color="{C["deep"]}" stop-opacity="0"/></radialGradient></defs>'''
    body='<rect width="1080" height="1350" fill="url(#g)"/>'
    body+='<ellipse cx="850" cy="520" rx="490" ry="470" fill="url(#r)"/>'
    body+=f'<path d="M-80 1050 C260 780 420 1250 760 920 S1050 680 1200 760" fill="none" stroke="{C["mint"]}" stroke-opacity=".28" stroke-width="3"/>'
    body+=f'<text x="84" y="105" fill="{C["pale"]}" font-family="Inter,Arial" font-size="20" letter-spacing="5">NAPSE / SYSTEM NOTES</text>'
    body+=f'<text x="84" y="510" fill="{C["white"]}" font-family="Manrope,Arial" font-size="76" font-weight="700">Intelligence</text>'
    body+=f'<text x="84" y="600" fill="{C["white"]}" font-family="Manrope,Arial" font-size="76" font-weight="700">needs</text>'
    body+=f'<text x="84" y="690" fill="{C["pale"]}" font-family="Manrope,Arial" font-size="76" font-weight="700">engineering.</text>'
    body+=f'<text x="84" y="1200" fill="{C["mint"]}" font-family="Inter,Arial" font-size="22">CAPACITY · SYSTEMS · OPERATION</text>'
    body+=f'<path d="M84 1240 H996" stroke="{C["sage"]}" stroke-opacity=".5"/>'
    body+=f'<text x="84" y="1290" fill="{C["pale"]}" font-family="Inter,Arial" font-size="18">VISUAL TEMPLATE / EDIT TEXT BEFORE PUBLICATION</text>'
    return svg_wrap(1080,1350,body,defs)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--output",default="creative-engine/assets/generated")
    args=ap.parse_args()
    out=Path(args.output); out.mkdir(parents=True,exist_ok=True)
    assets={"napse-palette-board.svg":palette_board(),
            "napse-organic-field.svg":organic_field(),
            "napse-social-template.svg":social_template()}
    for name,content in assets.items():
        (out/name).write_text(content,encoding="utf-8")
        print(f"created: {out/name}")
if __name__=="__main__": main()
