# Napse Creative Studio

**Runtime:** Next.js 16.4.6 · React 19.3.1 · Node.js 24.x.

A campaign-first, local-first creative operations workspace for Napse. It turns a campaign brief into a guided visual production, review and export workflow while applying the approved Napse visual foundations.

## Workflow

1. **Campaign briefing** — objective, channel, audience, message, CTA and visual concept.
2. **Visual direction** — choose one of eight reusable families: Field, System, Engineering, Capability, Evidence, Human, Signal or Build log.
3. **Prompt assembly** — combines campaign context, family guidance, Napse palette, anti-direction and target export format.
4. **Batch generation** — produce 1, 3 or 4 variations with a reproducible base seed, using offline SVG or optional FLUX.1 schnell.
5. **Review** — approve, discard or reopen generated assets. Discarded assets remain in the local history until explicitly deleted.
6. **Library and references** — store generated assets and manually imported image references in browser IndexedDB.
7. **Export** — crop PNGs for Instagram feed/story, LinkedIn square/landscape and web hero/wide placements.
8. **History** — inspect batches, provider mode, completion status, seed and local remote-request counts.

## Data and persistence

- Campaign briefs, generation logs, generated assets and reference images are stored in IndexedDB on the current browser/device.
- The IndexedDB database upgrades from schema v1 to v2 without deleting the existing \`assets\` object store.
- Imported references are stored in the library, but are not yet passed to FLUX as image-conditioning inputs. They are currently a human-curated reference shelf.
- The history's remote-request counter measures calls initiated by this Studio in this browser. It is **not** the official Cloudflare account quota or billing meter; no provider quota endpoint is queried.
- Local records do not sync between browsers or devices. Clearing browser data may remove them.
- No automatic publishing, analytics, tracking or cloud asset storage is configured.

## Generation providers

### Offline SVG

- Runs in the browser with no API, GPU, external service or generation credits.
- Creates procedural abstract vector compositions based on the selected family and seed.
- It does not interpret the written brief semantically and is not a substitute for text-to-image generation.

### Cloudflare Workers AI / FLUX.1 schnell

- Semantic text-to-image path, when credentials and the explicit free-plan guardrails are configured.
- \`app/api/generate/route.ts\` is the only place holding the Cloudflare API token.
- Requires \`CLOUDFLARE_ACCOUNT_ID\`, \`CLOUDFLARE_API_TOKEN\`, \`STUDIO_ACCESS_PASSWORD\`, \`NAPSE_ALLOW_REMOTE_IMAGE_GENERATION=true\` and \`NAPSE_CLOUDFLARE_PLAN=free\`.
- The free-plan confirmation is an operator assertion, not a live billing verification. Confirm the account plan and current allocation in Cloudflare before enabling.
- No paid fallback or automatic provider switching. A failed request is logged as failed/partial; completed assets remain available.
- The source image is square; other export sizes are center crops/upscales and must be reviewed before publication.

## Local development

\`\`\`bash
cd creative-studio
cp .env.example .env.local
npm install
npm run dev
\`\`\`

Set the environment variables above only after confirming that the Cloudflare account is on Workers Free. Never commit \`.env.local\` or share API tokens in chat.

## Deploy to Vercel

The Vercel project \`napse-creative-studio\` has a successful preview deployment and SSO protection. Its GitHub repository integration has not been connected, so pushes to \`main\` do not automatically redeploy this project. To enable Git-based deployments, grant Vercel's GitHub integration access to \`Napse-Digital/napse-foundations\` and set the project root directory to \`creative-studio\`.

The app does not require paid image generation to use the offline workflow. Configure the five remote-generation environment variables in Vercel only when you intentionally enable FLUX.

## Quality gates

The GitHub Actions workflow \`.github/workflows/creative-studio-ci.yml\` runs TypeScript checking and a Next.js production build for the Studio.

## Source of truth

- [Napse Creative Engine](../creative-engine/README.md)
- [Brand brief](../creative-engine/brand-brief.md)
- [Design system](../creative-engine/design-system.md)
- [Provider and cost policy](../creative-engine/generation-providers.md)
