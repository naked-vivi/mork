# Mork

Mork turns a written dialogue into one audio file with a different voice for each speaker. A teacher pastes a conversation (one `Name: text` turn per line), picks a voice per person, and downloads the audio to play in class. It works in any language Gemini TTS supports; the first user teaches Thai in Myanmar. Planned home: `mork.vivianaein.dev`.

## Stack

- **Language / Runtime**: TypeScript (strict, no `any`), React 19
- **Framework**: Next.js 16.5 App Router on Cloudflare Workers via `@opennextjs/cloudflare` (Node.js runtime, never `edge`). OpenNext is a deliberate choice over vinext; do not migrate unless asked.
- **Key dependencies**: Gemini TTS over REST, Tailwind CSS 4, wrangler
- **Package manager**: bun

## Build approach

<TBD, set by /scope>

## Commands

```bash
bun install
bun run dev                # next dev, http://localhost:3000
bun run lint
bunx tsc --noEmit          # typecheck
bun run preview            # build and run in the local Workers runtime
bun run deploy             # build and deploy to Cloudflare
bun run cf-typegen         # after any wrangler.jsonc change
```

Test: none yet.

## Gemini and hosting constraints

- Gemini is blocked in Myanmar. Only the server route calls Gemini, never the browser. The key is `GEMINI_API_KEY`: `.env.local` locally, `wrangler secret put GEMINI_API_KEY` in production.
- Workers usually run near the visitor, so a call from Myanmar could leave from a blocked location. `wrangler.jsonc` pins `placement.region` to `gcp:asia-southeast1` (Singapore). Keep it, and confirm a request from Myanmar still works after deploys.
- One request handles at most 2 speakers. With 3 or more, generate one single speaker request per line (or run of lines by the same person) and join them in order.
- Thai and Burmese work on `gemini-3.8-flash-tts` only, not `gemini-3.8-flash-lite-tts`. The language is detected automatically.
- REST: `POST https://generativelanguage.googleapis.com/v1beta/interactions` (v1beta required). Audio comes back as base64 WAV, 24 kHz mono 16 bit PCM; strip the RIFF header before joining, or ask for `audio/l16` to get raw PCM. Docs: https://ai.google.dev/gemini-api/docs/speech-generation
- Free tier quota is small: retry 429 and 5xx with backoff, at most 2 to 3 requests in parallel.
- Workers allow little CPU time per request. Keep the route a thin proxy; join audio and encode WAV/MP3 in the browser unless a spec decides otherwise.
- The docs describe voices by style (Bright, Firm), not gender. Any female/male grouping is our own label; check it by ear.

## Specs

Stored in `docs/specs/`. Format: `docs/specs/NNNN-title.md`.

## Rules

- Functional style: pure functions by default (parsing, audio math, request building). Side effects (Gemini calls, `localStorage`, downloads) stay at the edges, in the route handler and hooks.
- Immutable data: `const`, `readonly`, no mutation in place. Plain functions over classes; module level values are constants only.
- Expected failures return an explicit result instead of throwing. One error shape everywhere: the API answers `{ error: { code, message } }` and the UI maps it to a friendly message (quota, region, bad input).
- Folders: private folders in `app/`: `_components`, `_hooks`, `_lib`, `_constants`, `_styles`. Shared types are ambient globals in `types/*.d.ts`. Magic numbers, model ids and the voice list live in `_constants`.
- One component per file, no nested or inline helper components. Markup or logic repeated in 2 or more places becomes one prop driven component or `_lib` function.
- Named exports only, except the default exports Next.js requires (page, layout, config files).
- Validate env vars at startup with a schema and fail fast with a clear message.
- Accessibility baseline is WCAG AA: labels, keyboard use, visible focus, contrast.
- No comments by default. When one is truly worth it: one line, starting with `*`, `$` or `!`.

## Tooling

- Lint: ESLint (`eslint-config-next`, installed). Format: Prettier with `prettier-plugin-tailwindcss` (to install).
- Before commit: lint and format staged files, then typecheck (to install).
- Tests: none yet. CI: not yet.

## Git

- integration: off (never commit or push unless asked)
- commits: authored by `naked-vivi` (local git config), grouped into small meaningful Conventional Commits (never one big commit), each ending with a `Co-Authored-By: Claude` trailer
- remote: `git@github.com:naked-vivi/mork.git` over SSH with naked-vivi's key (`core.sshCommand`); https pushes are refused

## Agent skills

- [wrangler](.claude/skills/wrangler/): `cloudflare/skills`, Wrangler commands, config, secrets and deploys
- [workers-best-practices](.claude/skills/workers-best-practices/): `cloudflare/skills`, Workers runtime patterns and limits
- [nextjs-on-cloudflare](.claude/skills/nextjs-on-cloudflare/): `cloudflare/skills`, Next.js on Workers (it prefers vinext; this project stays on OpenNext)
- [gemini-api-dev](.claude/skills/gemini-api-dev/): `google-gemini/gemini-skills`, Gemini API usage including speech generation (TTS)
- [vercel-react-best-practices](.claude/skills/vercel-react-best-practices/): `vercel-labs/agent-skills`, React and Next.js performance patterns
- [accessibility](.claude/skills/accessibility/): `addyosmani/web-quality-skills`, WCAG 2.2 audits and fixes

MCP servers: next-devtools-mcp (recommended)

## Context files

<!-- Nested AGENTS.md files are listed here as they are created -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
