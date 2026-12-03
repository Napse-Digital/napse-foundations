#!/usr/bin/env python3
"""Sequential, opt-in batch generation from first-week-prompts.json."""
from __future__ import annotations
import argparse
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DEFAULT_PROMPTS = HERE.parent / "prompt-library" / "first-week-prompts.json"

def main() -> int:
    parser = argparse.ArgumentParser(description="Generate the Napse first-week visual batch.")
    parser.add_argument("--prompts", default=str(DEFAULT_PROMPTS))
    parser.add_argument("--output", default=str(HERE.parent / "assets" / "generated" / "first-week"))
    parser.add_argument("--limit", type=int, default=10, choices=range(1, 11))
    parser.add_argument("--steps", type=int, default=4, choices=range(1, 9))
    args = parser.parse_args()

    data = json.loads(Path(args.prompts).read_text(encoding="utf-8"))
    items = data.get("images", [])[:args.limit]
    if not items:
        parser.error("No prompts found.")
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    print(f"About to request {len(items)} image(s), sequentially. No retries or paid fallback.")
    for index, item in enumerate(items, start=1):
        destination = output / item["filename"]
        print(f"[{index}/{len(items)}] {item['id']} ({item['family']})")
        command = [
            sys.executable, str(HERE / "cloudflare_flux.py"),
            "--prompt", item["prompt"], "--output", str(destination),
            "--steps", str(args.steps),
        ]
        result = subprocess.run(command, check=False)
        if result.returncode != 0:
            print("Batch stopped. Fix the reported issue before restarting.", file=sys.stderr)
            return result.returncode
    print(f"Completed {len(items)} image(s) in {output}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
