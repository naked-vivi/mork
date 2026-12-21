# Mork

Mork turns a written two speaker dialogue into one lesson audio file, with a distinct Gemini voice per speaker, plus a public page students can replay. It works in any language Gemini TTS supports; the first user teaches Thai in Myanmar. It doubles as a full stack case study. Planned home: `mork.vivianaein.dev`. This file is the only AI context file in the repo: no CLAUDE.md, no nested AGENTS.md.

## Stack

- **Language / Runtime**: TypeScript (strict, no `any`), React 19, Node.js runtime only (never `edge`)
- **Framework**: Next.js 16.5 App Router on Cloudflare Workers via `@opennextjs/cloudflare`. OpenNext is a deliberate choice over vinext; do not migrate unless asked.
- **UI**: Tailwind CSS 4, shadcn/ui (`radix-nova`, Radix), lucide-react, next-themes, Motion (`motion/react`), Lenis; fonts Geist, Geist Mono, Noto Sans Thai, Noto Sans Myanmar
- **Data**: Neon Postgres through Prisma 7.10.1 (pinned), Better Auth 1.7.31 (email and password), Cloudflare R2 through `@aws-sdk/client-s3`, Zod 4
- **AI, server only**: Gemini TTS (`@google/genai`) and Claude (`@anthropic-ai/sdk`), added when generation is built
- **Package manager**: bun

## Build approach

<TBD, set by /scope>

## Commands

```bash
bun install
bun run dev                # http://localhost:15823
bun run lint
bun run typecheck          # next typegen, then tsc
bun run db:generate        # prisma generate into generated/prisma
bun run db:migrate         # prisma migrate dev (needs DIRECT_URL)
bun run diagram            # rebuild docs/mork-architecture.excalidraw
bun run preview            # build and run in the local Workers runtime
bun run deploy             # build and deploy to Cloudflare
bun run cf-typegen         # after any wrangler.jsonc change
```

Test: none yet.

## Platform constraints

- Gemini is blocked in Myanmar, so the browser never calls Gemini or Claude. `wrangler.jsonc` pins `placement.region` to `gcp:asia-southeast1`; keep it and confirm a request from Myanmar works after deploys.
- Workers Free allows 10 ms CPU per request. Password hashing (scrypt) and audio stitching exceed that, so production needs Workers Paid.
- Workers forbid I/O reuse across requests: the Prisma client and Better Auth instance are created per request (`getDb()`, `getAuth()` behind React `cache`), never at module scope.
- One Gemini request holds at most 2 prebuilt voices; Thai and Burmese need `gemini-3.8-flash-tts`.
- `next.config.ts` keeps build only packages (Prisma CLI and dev server, pglite, wrangler, workerd) out of file tracing. Without it OpenNext bundles every traced `.wasm` and the Worker grows from about 15 MiB to 58 MiB (limit 64 MiB). Add any new build only package there and check `wrangler deploy --dry-run` after dependency changes.
- OpenNext marks Node.js `proxy.ts` as experimental. Keep it a cookie presence check only.

## Design system

- Source of truth: https://rbp-minimal-template.vercel.app/ (React Bits Pro Minimal Template). Match its layout, palette, typography, animation and transitions exactly, using our own code, copy and artwork. Never copy its images, text or code.
- Tokens (`app/_styles/globals.css`): light `#ffffff` background, `#0a0a0a` text, `#f5f5f5` muted, `#737373` muted text, `#e5e5e5` border; dark `#0a0a0a`, `#fafafa`, `#171717`, `#a3a3a3`, `#262626`. Accent yellow `#ffd900` is `brand` (black text on it). `menu-card` is the menu panel card. shadcn `accent` stays neutral for hovers. Theme follows the system by default; the round button bottom right toggles it.
- Motion values live in `app/_constants/motion.ts`: easing `[0.16, 1, 0.3, 1]` and `[0.65, 0, 0.35, 1]`, nav spring, wheel spring, count spring, nav widths (42rem, 56rem after 50px scroll, 100% with the menu open), Lenis settings, hero wheel and dither settings. `MotionConfig reducedMotion="user"` wraps the app; Lenis and the dither canvas switch off for reduced motion.
- Landing order: floating header with Menu panel, Hero (letter blur in, chip subtitle, rotating card wheel, yellow CTA), Get Started, Features (sticky left column, numbered cards), Stats (count up), case study carousel, Architecture, FAQ (inverted rounded panel), yellow CTA card, yellow footer. All copy lives in `app/_constants/landing.ts`.
- Landing building blocks in `app/_components/marketing`: `SmoothScroll` (Lenis wrapper, `data-scroll-wrapper`, anchor offset -100), `Reveal` (fade up in view), `PillLink` (rounded-md to rounded-[50px] on hover, chevron circle scales), `DitherTrail` (own WebGL2 mouse trail with Bayer dither, desktop only), `RotatingCards`, `CountUp`, `CardArt` and `FeatureArt` (own greyscale artwork).
- App pages (auth, dashboard, lesson pages) use the same tokens; primary actions use `Button variant="brand"`, panels use `bg-surface` with hairline borders.
- Copy: no em dashes, no lorem ipsum, no invented metrics, quotes or testimonials (stats and the carousel use real Mork facts; no pricing section, Mork is non-commercial), no emojis. Dialogue text uses `font-script` and a `lang` attribute.

## Auth

- `/login` and `/register`: centered card, react-hook-form with `zodResolver`, field errors through `FormTextField`, server errors through `FormAlert`, Better Auth error codes mapped by `authErrorMessage`.
- `?next=` goes through `safeRedirectPath` and `withRedirectParam`; after success `router.replace(next)` then `router.refresh()`.
- `proxy.ts` only checks that the session cookie exists. Every page, layout and server action still calls `requireSession()`. Never redirect away from `/login` on the cookie alone (stale cookie loop).

## Dashboard and lesson pages

- Shell: shadcn `Sidebar` (`collapsible="icon"`, items from `APP_NAV`), `AppTopbar` with generations left today, `PageHeader` on every page, `EmptyState` for empty lists.
- Studio state changes only through `scriptEditorReducer`; IDs come from `crypto.randomUUID()` in event handlers. The paste parser (`parse-dialogue.ts`) accepts `Name: text`, two speakers max.
- Saves go through server actions in `app/_server/actions`, which return `Result`; show a toast on success and `FormAlert` on errors. Unbuilt features stay visible but disabled with one honest line.
- `/s/[slug]` is the public student page; `demo` is served from `DEMO_LESSON` without a database.

## Server layer (`app/_server`)

- Every file starts with `import "server-only"` (actions with `"use server"`). Env is validated per area in `env.ts` on first use and throws one clear message.
- Prisma generator: `prisma-client`, `runtime = "cloudflare"`, `compilerBuild = "small"`, output `generated/prisma` (gitignored). `DATABASE_URL` is Neon's pooled URL; `DIRECT_URL` is only for migrations. Do not upgrade to Prisma 8 until Better Auth supports it.
- Parse every boundary input (actions, stored JSON columns, env) with the schemas in `app/_lib/schemas`. Expected failures return `Result` with `{ code, message }`; only misconfiguration throws. Every query filters by the session `userId`.
- Generation jobs move only along `GENERATION_JOB_TRANSITIONS`, enforced with a conditional `updateMany`. The daily cap counts non failed jobs since 00:00 Asia/Bangkok (`DAILY_GENERATION_LIMIT`, default 20).
- R2 keys come from `storage-keys.ts`. Deleting a lesson deletes the row first, then every stored key and anything left under the lesson prefix.
- AI (next to build): Gemini and Claude only from here; stitch with `stitchWav` in `app/_lib/wav.ts` (24 kHz mono 16 bit PCM, one 44 byte header, no ffmpeg); retry 429 and 5xx with backoff, 2 to 3 requests in parallel; Claude output must pass `lessonScriptSchema`.

## Architecture diagram

- `app/_constants/architecture.ts` is the single model. `bun run diagram` writes `docs/mork-architecture.excalidraw`; never edit that file by hand. The landing SVG (`app/_components/architecture`) renders the same model with roughjs and simple-icons logos.
- Required arrow labels: `Auth Session`, `SQL Queries`, `Structured Script JSON`, `24kHz PCM Audio`, `S3 Upload`, `Zero-Egress Playback`.

## Env and secrets

- Local values go in `.env.local` (copy `.env.example`); production values with `wrangler secret put`. Never commit secrets and never prefix them with `NEXT_PUBLIC_`.

## Rules

- Functional style: pure functions by default; side effects stay in server modules, actions, route handlers and hooks.
- Immutable data: `const`, `readonly`, no mutation in place. Plain functions over classes; module level values are constants only.
- Folders: `app/_components/<area>` (one component per file, no nested or inline components), `app/_hooks`, `app/_lib` (with `schemas/`), `app/_constants` (all copy, limits, motion values, magic numbers), `app/_server` (with `actions/`), `app/_styles`, `app/_fonts`. Shared types are ambient globals in `types/*.d.ts`.
- Markup or logic repeated in 2 or more places becomes one prop driven component or `_lib` function.
- Named exports only, except the default exports Next.js requires.
- Accessibility baseline is WCAG AA: labels, keyboard use, visible focus, contrast, `aria` on icon buttons.
- No comments by default. When one is truly worth it: one line, starting with `*`, `$` or `!`.
- shadcn components: after `bunx shadcn add`, never overwrite `button.tsx` (answer no); it carries the `brand` variant.

## Tooling

- Lint: ESLint (`eslint-config-next`). Format: Prettier with `prettier-plugin-tailwindcss` (to install).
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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
