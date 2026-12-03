# Napse Creative Studio

A private, local-first creative workspace for Napse. The application is intentionally separate from the brand foundations and reads the same approved palette and art direction as its source of truth.

## MVP capabilities

- Generate one image or a sequential batch of three variations with Cloudflare Workers AI / FLUX.1 schnell.
- Start from ten first-week content ideas or write a custom visual brief.
- Apply Napse palette, family direction and anti-direction to every prompt.
- Preview the assembled prompt before sending it.
- Store generated assets in browser IndexedDB (no database or storage subscription).
- Export centered crops to 4:5, 1:1, 16:9 and 9:16 PNG.
- Browse the official Napse palette and art-direction constraints.
- Require a server-side workspace password and explicit free-plan opt-in before any remote call.

## Architecture

- Next.js App Router, deployed as a Vercel project rooted at `creative-studio/`.
- `app/api/generate/route.ts` is the only place holding the Cloudflare API token.
- FLUX.1 schnell returns a base64 JPEG; the route decodes it and returns image bytes.
- The browser library uses IndexedDB. Assets remain on the current browser/device.
- No analytics, tracking pixels, cloud asset storage or auto-publishing.
- No paid fallback, retry, or provider switching.

## Local development

```bash
cd creative-studio
cp .env.example .env.local
npm install
npm run dev
```

Set the variables in `.env.local` after confirming that the Cloudflare account is on Workers Free:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `NAPSE_ALLOW_REMOTE_IMAGE_GENERATION=true`
- `NAPSE_CLOUDFLARE_PLAN=free`
- `STUDIO_ACCESS_PASSWORD` (long random password)

The application refuses generation if any required safety gate or credential is missing. The password protects the generation endpoint; the UI itself is not a user-management system.

## Deploy to Vercel

Create a Vercel Git project for this repository with root directory `creative-studio`. Add the five environment variables above in Project Settings → Environment Variables. Keep the project private/protected until the access password is configured and verified. A public URL with a password gate is not a substitute for Vercel access protection.

The Vercel project must use the Hobby team; no paid Vercel feature is required by the app code. Confirm current platform limits before production use.

## Security and limits

- Never commit Cloudflare credentials or `.env.local`.
- The application has a small in-memory rate limit (3 calls/minute per server instance); this is a best-effort guardrail, not a distributed quota system.
- The Cloudflare plan confirmation is an operator assertion, not a live billing-plan verification. Check the Cloudflare dashboard before enabling.
- Workers AI free allocation is limited and may change. Requests fail after the free quota is exhausted; no paid upgrade or billing fallback is attempted.
- FLUX.1 schnell produces a square source image. Aspect-ratio exports are center crops/upscales; compose the subject centrally and inspect every export.
- Generated content is a draft. Human review is required before publication.

## Source of truth

- [Napse Creative Engine](../creative-engine/README.md)
- [Brand brief](../creative-engine/brand-brief.md)
- [Design system](../creative-engine/design-system.md)
- [Provider and cost policy](../creative-engine/generation-providers.md)
