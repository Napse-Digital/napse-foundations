# Napse Creative Studio

**Runtime:** Next.js 16.4.6 · React 19.3.1 · Node.js 24.x.

A private, local-first creative workspace for Napse. The application is intentionally separate from the brand foundations and reads the same approved palette and art direction as its source of truth.

## MVP capabilities

- Generate procedural vector artwork offline with no API, or semantic images through Cloudflare Workers AI / FLUX.1 schnell.
- Generate one image or a sequential batch of three variations.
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
- Offline generator creates original SVG compositions in the browser with no network call.
- FLUX.1 schnell returns a base64 JPEG; the route decodes it and returns image bytes.
- The browser library uses IndexedDB. Assets remain on the current browser/device.
- No analytics, tracking pixels, cloud asset storage or auto-publishing.
- No paid fallback, retry, or provider switching.
- Offline vector generation is available without Cloudflare credentials; it creates abstract family-based compositions, not semantic text-to-image results.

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

The Vercel project `napse-creative-studio` has a successful preview deployment and SSO protection. Its current source was uploaded as an API snapshot because the Vercel GitHub integration does not currently expose the `Napse-Digital/napse-foundations` repository. This means pushes do not yet trigger automatic deployments. To enable Git-based deployments, grant the Vercel GitHub integration access to that repository and configure the project root directory as `creative-studio`.

Add the five environment variables above in Project Settings → Environment Variables. Image generation remains disabled until the Cloudflare credentials, workspace password and explicit Workers Free opt-in are configured. Do not share API tokens in Git or commit them to this repository. The project uses the Hobby team; no paid Vercel feature is required by the app code.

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
