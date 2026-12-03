#!/usr/bin/env python3
"""Opt-in FLUX.1 schnell adapter for Cloudflare Workers AI.

No SDK required. Uses Python stdlib only. Never retries or switches providers.
Set:
  NAPSE_ALLOW_REMOTE_IMAGE_GENERATION=true
  NAPSE_CLOUDFLARE_PLAN=free
  CLOUDFLARE_ACCOUNT_ID=...
  CLOUDFLARE_API_TOKEN=...
"""
from __future__ import annotations
import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

MODEL = "@cf/black-forest-labs/flux-1-schnell"
BASE = "https://api.cloudflare.com/client/v4/accounts"

def main() -> int:
    parser = argparse.ArgumentParser(description="Generate one image with Cloudflare FLUX.1 schnell.")
    parser.add_argument("--prompt", required=True, help="Visual description, preferably in English.")
    parser.add_argument("--output", required=True, help="Destination .png file.")
    parser.add_argument("--steps", type=int, default=4, choices=range(1, 9))
    parser.add_argument("--seed", type=int, default=None)
    args = parser.parse_args()

    if os.getenv("NAPSE_ALLOW_REMOTE_IMAGE_GENERATION", "").lower() != "true":
        parser.error("Remote generation disabled. Set NAPSE_ALLOW_REMOTE_IMAGE_GENERATION=true to opt in.")
    if os.getenv("NAPSE_CLOUDFLARE_PLAN", "").lower() != "free":
        parser.error("Refusing request: set NAPSE_CLOUDFLARE_PLAN=free only after confirming Workers Free in Cloudflare.")
    account = os.getenv("CLOUDFLARE_ACCOUNT_ID")
    token = os.getenv("CLOUDFLARE_API_TOKEN")
    if not account or not token:
        parser.error("CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required.")
    if len(args.prompt) > 2048:
        parser.error("Prompt must be 2048 characters or fewer.")

    payload = {"prompt": args.prompt, "steps": args.steps}
    if args.seed is not None:
        payload["seed"] = args.seed
    url = f"{BASE}/{account}/ai/run/{MODEL}"
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=180) as response:
            raw = response.read()
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        print(f"Cloudflare returned HTTP {exc.code}: {detail}", file=sys.stderr)
        return 2
    except urllib.error.URLError as exc:
        print(f"Network error: {exc}", file=sys.stderr)
        return 2

    try:
        result = json.loads(raw.decode("utf-8"))
        image_b64 = result.get("result", {}).get("image")
        if not image_b64 and isinstance(result.get("result"), str):
            image_b64 = result["result"]
        if not image_b64:
            raise ValueError("Response did not contain result.image")
        image_bytes = base64.b64decode(image_b64)
    except Exception as exc:
        print(f"Could not decode image response: {exc}", file=sys.stderr)
        return 3

    destination = Path(args.output)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(image_bytes)
    print(f"Saved {destination} ({len(image_bytes)} bytes)")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
