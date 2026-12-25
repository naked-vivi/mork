# Mork

Mork turns a written dialogue (1 to 4 speakers, `SCRIPT_LIMITS.maxSpeakers`) into one lesson audio file, with a distinct Gemini voice per speaker, plus a public page students can replay. It works in any language Gemini TTS supports; the first user teaches Thai in Myanmar. It doubles as a full stack case study. Planned home: `mork.vivianaein.dev`. This file is the only AI context file in the repo: no CLAUDE.md, no nested AGENTS.md.

## Stack

- **Language / Runtime**: TypeScript (strict, no `any`), React 19, Node.js runtime only (never `edge`)
- **Framework**: Next.js 16.5 App Router on Cloudflare Workers via `@opennextjs/cloudflare`. OpenNext is a deliberate choice over vinext; do not migrate unless asked.
- **UI**: Tailwind CSS 4, shadcn/ui (`radix-nova`, Radix), react-icons (Tabler `react-icons/tb` everywhere, `react-icons/vsc` only for the password eye; no lucide), next-themes, Motion (`motion/react`), Lenis, Paper Shaders (`@paper-design/shaders-react`); fonts Geist, Geist Mono, Noto Sans Thai, Noto Sans Myanmar
- **Data**: Neon Postgres through Prisma 7.10.1 (pinned), Better Auth 1.7.31 (email and password), Cloudflare R2 through `@aws-sdk/client-s3`, Zod 4
- **AI, server only**: Gemini TTS (`@google/genai`, Interactions API on `v1beta`); Claude (`@anthropic-ai/sdk`, `claude-opus-5-6`) for drafting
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
bun run diagram            # rebuild docs/mork-architecture.excalidraw and .svg
bun run email:preview      # write every email to .email-preview/ (gitignored)
bun run preview            # build and run in the local Workers runtime
bun run deploy             # build and deploy to Cloudflare
bun run cf-typegen         # after any wrangler.jsonc change
```

Test: none yet.

## Platform constraints

- Gemini is blocked in Myanmar, so the browser never calls Gemini or Claude. `wrangler.jsonc` pins `placement.region` to `gcp:asia-southeast1`; keep it and confirm a request from Myanmar works after deploys.
- Workers Free allows 10 ms CPU per request. Password hashing (scrypt) and audio stitching exceed that, so production needs Workers Paid.
- Workers forbid I/O reuse across requests: the Prisma client and Better Auth instance are created per request (`getDb()`, `getAuth()` behind React `cache`), never at module scope.
- One Gemini request holds at most 2 prebuilt voices and returns no timestamps. Mork runs on the free tier (10 TTS requests a day per key), so it sends one request per pair of speakers, never one per line: 1 or 2 speakers is 1 request, 3 or 4 is 2. Thai and Burmese need `gemini-3.8-flash-tts`.
- OpenNext copies `.env.local` into the Worker build as fallbacks behind Cloudflare secrets, so a value missing from Cloudflare can still work from this machine and break from any other. Put every production value in Cloudflare with `wrangler secret put`.
- `next.config.ts` keeps build only packages (Prisma CLI and dev server, pglite, wrangler, workerd) out of file tracing. Without it OpenNext bundles every traced `.wasm` and the Worker grows from about 15 MiB to 58 MiB (limit 64 MiB). Add any new build only package there and check `wrangler deploy --dry-run` after dependency changes.
- OpenNext marks Node.js `proxy.ts` as experimental. Keep it a cookie presence check only.
- `wrangler.jsonc` keeps `keep_names: false`: with it on, esbuild wraps functions in `__name`, and next-themes' inline theme script then throws `__name is not defined` in every browser. The live domain `mork.vivianaein.dev` is a `custom_domain` route there.

## Design system

- Source of truth: https://rbp-minimal-template.vercel.app/ (React Bits Pro Minimal Template). Match its layout, palette, typography, animation and transitions exactly, using our own code, copy and artwork. Never copy its images, text or code.
- Logo: `app/icon.svg` (Peak m: white m between yellow bars on a `#0a0a0a` tile) is the source artwork; `MorkMark` draws the same shapes in the app. The landing navbar keeps the text wordmark.
- Tokens (`app/_styles/globals.css`): light `#ffffff` background, `#0a0a0a` text, `#f5f5f5` muted, `#737373` muted text, `#e5e5e5` border; dark `#0a0a0a`, `#fafafa`, `#171717`, `#a3a3a3`, `#262626`. Accent yellow `#ffd900` is `brand` (black text on it). `menu-card` is the menu panel card. shadcn `accent` stays neutral for hovers. Theme follows the system by default; the round button bottom right toggles it.
- Motion values live in `app/_constants/motion.ts`: easing `[0.16, 1, 0.3, 1]` and `[0.65, 0, 0.35, 1]`, nav spring, wheel spring, count spring, nav widths (42rem, 56rem after 50px scroll, 100% with the menu open), Lenis settings, hero wheel and dither settings. `MotionConfig reducedMotion="user"` wraps the app; Lenis and the dither canvas switch off for reduced motion.
- Landing order: floating header with Menu panel, Hero (letter blur in, chip subtitle, rotating card wheel, yellow CTA), Get Started, Features (sticky left column, numbered cards), Stats (count up), case study carousel, Testimonials (published `Testimonial` rows only; while none exist, one card in the same design signed by mork invites teachers), FAQ (inverted rounded panel), yellow CTA card, yellow footer ("All rights reserved."). All copy lives in `app/_constants/landing.ts`.
- The case study lives only in the landing carousel: problem, constraint, fix, workflow and result, in plain words with no tech stack names. Each card title is 2 lines and each description 3 lines on desktop. There is no separate case study page and no landing architecture section (the diagram is for the README). FAQ answers are for non technical teachers.
- Testimonials come only from the `Testimonial` table (`listPublishedTestimonials`, rows with `publishedAt` set, `lang` per quote, optional `rating` 1 to 5 that shows stars only when present). They render as a snap carousel of `bg-muted` cards (stars above the quote, no quote marks, an initials avatar tile with the name and role on two lines) with arrows and dots below; `useSnapCarousel` drives both this and the case study carousel. Only in `next dev` with no published row, `TESTIMONIAL_PREVIEW` sample cards show, with no note or banner; production never renders them. Never seed or hardcode quotes. Teachers write them on `/feedback` (`FeedbackForm`, `saveFeedback`): one row per teacher (`userId` unique, deleted with the account), saved with `publishedAt` null, so nothing shows until an admin publishes it on `/review` (`requireAdmin` in `admin.ts` checks `user.role === "admin"`, set by hand in the Neon console and never from a request, and shows a 404 to everyone else; the sidebar's Admin group shows the waiting count); editing a row sets it back to null. `sendFeedbackReviewEmail` mails new feedback, with a button to the review page, to `FEEDBACK_REVIEW_EMAIL` when it is set. The library shows `FeedbackRequestCard` once a teacher has a completed generation and no feedback (`shouldAskForFeedback`); Not now stores `feedbackPromptDismissedAt` and waits `FEEDBACK_PROMPT.snoozeDays`. The query calls `connection()`, so `/` renders per request; it sits in `Suspense` and falls back to the invitation card on error.
- Landing building blocks in `app/_components/marketing`: `SmoothScroll` (Lenis wrapper, `data-scroll-wrapper`, anchor offset -100), `Reveal` (fade up in view), `PillLink` (rounded-md to rounded-[50px] on hover; classes from `pillClassName` in `app/_lib/pill.ts`, shared with `PillButton` in `app/_components/shared`). No button or logo anywhere has a shadow, a hover glow, a chevron circle or a hover scale, `DitherTrail` (own WebGL2 mouse trail with Bayer dither, desktop only), `RotatingCards`, `CountUp`, `CardArt` and `FeatureArt` (own greyscale artwork).
- App pages (auth, dashboard, lesson pages) use the same tokens; primary actions use `Button variant="brand"`, panels use `bg-surface` with hairline borders.
- No one-sided bold accent borders anywhere (a colored top bar on an email, a thick left border on a card or alert); use even hairline borders, tints or spacing.
- Separators between pieces of text are never a typed `·` or `•`: use `DotSeparator` (a small round `bg-current` dot, `max(5px, 0.22em)`), `DotSeparated` for a row of short facts, and `DotText` for stored text such as lesson titles that may contain a dot. Only plain-text places (the tab title template, emails, the README) keep the character.
- Copy: no em dashes, no lorem ipsum, no invented metrics, quotes or testimonials (stats and the carousel use real Mork facts; no pricing section, Mork is non-commercial), no emojis. Dialogue text uses `font-script` and a `lang` attribute.

## Auth

- `/login` and `/register` both render `AuthSection` (layout modelled on 21st.dev solaceui "Auth Section 3"): left panel (no logo) with title, a one line description, Google and Facebook buttons, "or" divider, form, and a switch link that toggles sign in and sign up in place (URL updated with `history.replaceState`); right panel with Paper `FlutedGlass` over a black gradient, a Mork statement (never an invented testimonial) whose `MorkMark` avatar links to `/`, and a tilted window showing `public/auth/mork-studio.jpg` (a real dark Studio screenshot; retake it when the Studio or logo changes).
- Google and Facebook turn on only when `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` and `FACEBOOK_CLIENT_ID`/`FACEBOOK_CLIENT_SECRET` are set; otherwise their buttons stay disabled. OAuth redirect URIs are `<BETTER_AUTH_URL>/api/auth/callback/google` and `/callback/facebook`.
- Sign up asks for first and last name (stored as `name`), email, password and a confirm password on their own rows (`NewPasswordFields`), and a required Terms and Privacy consent (no "Keep me signed in"; Better Auth remembers sessions by default) linking to `/terms` and `/privacy` (copy in `app/_constants/legal.ts`).
- Forms use shadcn `Field` components with react-hook-form `Controller` and `zodResolver` (the old shadcn `Form` component has no files in `radix-nova`): `AuthField` (`InputGroup`), `PasswordField` (`VscEye`/`VscEyeClosed` toggle), `AuthCheckbox` (shadcn `Checkbox`). Inputs are `min-h-11` with `rounded-md`, like the buttons. Required fields show a red `RequiredMark` (`*` after a space, `aria-hidden`) and set `required`. Focus styling comes from the shared ui components (see Dashboard and lesson pages), so auth fields carry no focus overrides. Every toast goes through `notifySuccess` / `notifyError` (`app/_lib/notify.ts`): the title is always `TOAST_TITLES` ("Success" or "Error") and the message is the `description`; never call `toast` directly. Server and social errors in the auth flows and in Settings › Ways to sign in are toasts (the root `<Toaster richColors closeButton />`), never an inline box; errors that arrive in the URL toast once with a fixed id (`AUTH.toastIds`). Field validation stays under each field. Better Auth codes are mapped by `authErrorMessage` (429 shows the rate limit message).
- Auth buttons use the landing pill radius (`rounded-md`, `rounded-[50px]` on hover) like every button: `PillButton` (`min-h-11`), `outline` with the provider logo inline for Google and Facebook, `brand` for submit.
- No visible scrollbars on landing or auth: the landing scroll wrapper, the auth `<main>` (its own `h-dvh` scroll area), the menu panel and the case study carousel all use `no-scrollbar` from `globals.css`. The scroll content is `relative`, so absolutely positioned children (like `sr-only` lists) stay inside the scroll area instead of stretching the page and adding a second scrollbar.
- `?next=` goes through `safeRedirectPath`; social errors come back as `?error=social`.
- Email codes use the Better Auth `emailOTP` plugin (6 digits, 10 minutes, hashed in `verification`, 5 tries). `requireEmailVerification` is on: sign up and an unverified sign in both land on `/verify-email?email=`, which signs the user in on success. Forgot password is `/forgot-password` ("Forgot password?" sits beside the Password label and carries the typed email), then `/forgot-password/verify`, then `/reset-password`; the checked code moves between the last two in `sessionStorage` (`reset-code.ts`), never the URL. All of these pages use `AuthStepPage` (same shell and showcase as login) with copy in `AUTH_STEPS`, and `OtpForm` serves both verify pages (shadcn `InputOTP`, auto submit, resend after 60 seconds).
- Social sign in: Google uses `prompt: "select_account"`; Facebook only returns a confirmed primary email, so `mapProfileToUser` marks it verified. `accountLinking` trusts Google and Facebook, and Better Auth only links implicitly into a local account whose email is already verified. Social buttons use the bare `/login` as `errorCallbackURL` so Better Auth's own `?error=<code>` arrives intact; `socialErrorMessage` maps each code (`SOCIAL_ERROR_MESSAGES`) on `/login` and on `/settings`.
- New passwords (sign up, reset, change) need at least 6 characters with an uppercase letter, a lowercase letter, a number and a symbol (`isStrongPassword` in `app/_lib/password.ts`, used by the zod schema and by a `hooks.before` that throws `PASSWORD_TOO_WEAK` for `AUTH.newPasswordFields`). Signing in never checks strength, so older passwords still work.
- Sign up refuses an email that already has an account (a `hooks.before` on `/sign-up/email` throws `USER_ALREADY_EXISTS`); the form shows it as a sonner toast and stays put. This deliberately trades Better Auth's enumeration protection for a clear message, so keep the sign up rate limit tight. "Create account" stays disabled until the terms box is checked.
- Rate limits are on in every environment and stored in the `RateLimit` table (`rate_limit`), so they hold across Workers isolates; the key is the `cf-connecting-ip` address plus the path. Rules live in `AUTH.rateLimit` (sign in 5 a minute, sign up 3 per 5 minutes, change password 5 per 5 minutes, social and linking 10 a minute, everything else 60 a minute); the email code endpoints keep the plugin's 5 a minute.
- `app/(auth)/layout.tsx` renders `AuthShell` (the grid and the right side `AuthShowcase`) once, so the showcase and its shader never remount when moving between login, register, forgot password, the code pages and reset; each page renders only its left panel (`AuthPanel` or `AuthStepPage`).
- Sign out always asks first: the user menu item opens a shadcn `AlertDialog` (copy in `SIGN_OUT_DIALOG`); the dropdown is `modal={false}` so the dialog never leaves the page unclickable.
- `AuthRoute` redirects a signed in visitor away from `/login` and `/register` only after `getSession()` validates the session, never on the cookie alone.
- Settings has "Ways to sign in" (`SignInMethods`): accounts come from `listUserAccounts`, unlinking takes the account row `id`, the last way to sign in cannot be removed, connecting calls `linkSocial` back to `/settings?linked=<provider>`. Google or Facebook only users get "Add a password", which is the forgot password flow (its reset creates the credential account). Change password always revokes other sessions.
- Every email shares one layout in `app/_lib/email-templates.ts` (logo from `/icon-192.png`, escaped values, plain text twin): the code emails, a welcome email (after email verification, or from `databaseHooks.user.create.after` when a social sign up arrives verified) and a password changed notice (from `onPasswordReset` and an after hook on `/change-password`). Copy lives in `app/_constants/email.ts`; `bun run email:preview` renders them all.
- Emails go through Resend's REST API in `app/_server/email.ts` (`RESEND_API_KEY`, `EMAIL_FROM`), sent in the background with `waitUntil`. In `next dev` without a key the code is printed to the server console instead; every other environment throws a clear error the first time auth runs without them.
- `proxy.ts` only checks that the session cookie exists. Every page, layout and server action still calls `requireSession()`. Never redirect away from `/login` on the cookie alone (stale cookie loop).

## Dashboard and lesson pages

- Shell: shadcn `Sidebar` (`collapsible="icon"`, items from `APP_NAV`), `AppTopbar` with generations left today, `PageHeader` on every page, `EmptyState` for empty lists. The sidebar header (logo, "mork" and `APP_SIDEBAR.tagline`) and the top bar are both `h-16` so their borders line up; nav tabs are `h-11` at 15px with a `gap-1.5` between them.
- Controls match landing and auth everywhere: inputs, selects and buttons are 44px (`h-11` / `min-h-11`) with `rounded-md` (buttons go `rounded-[50px]` on hover), standalone icon buttons are `size="icon"` (44px); only tool buttons inside a card or an input (line row tools, speaker remove, password eye) stay `icon-sm`. Select content is a popper below its trigger and dropdown menus default to `side="bottom"` (Radix flips one up only when there is no room, like the account menu at the sidebar bottom). Never pin a smaller height (`h-8`, `h-9`, `h-10`) on a control.
- Focus is the same everywhere and lives in the root ui components (`input`, `textarea`, `input-group`, `select`, `input-otp`, `checkbox`, `switch`): a thin `brand` border, no ring, `duration-300 ease-in-out`; an invalid field keeps its red border even when focused, and an open select keeps the `brand` border. Never add a focus ring or a per page focus override to a field.
- Studio state changes only through `scriptEditorReducer`; IDs come from `crypto.randomUUID()` in event handlers. A lesson has 1 to 4 speakers keyed `A` to `D` (`SPEAKER_KEYS`), each with a color token (`--speaker-a` to `--speaker-d`, `SPEAKER_COLOR_CLASS`); Add speaker is disabled at 4. The cap keeps every lesson at 2 Gemini requests or fewer on the free tier. The paste parser (`parse-dialogue.ts`) accepts `Name: text` and makes one speaker per name, up to the limit; a speaker can only be removed once no line uses it. Never write copy that implies a dialogue has exactly two speakers (no "two voices"); the tagline is "One teacher, a full cast". Saved voice sets (`VoiceSet`, a JSON list of voices) replace the old two-voice pairs.
- Saves go through server actions in `app/_server/actions`, which return `Result`; show a toast on success and `FormAlert` on errors. Unbuilt features stay visible but disabled with one honest line.
- The studio's Draft with Claude panel (`DraftPanel`, copy in `DRAFT_COPY`) applies a draft with `applyDraft` (replaces the lines, keeps the voices already chosen) and a fill-in with `applyLineNotes` (fills only empty romanization and translation, and the summary and word list only when they are empty). The For students section (`LessonNotesPanel`, `VocabularyRow`) edits `level`, `summary` and `vocabulary`, which save with the lesson and show on the student page.
- `/s/[slug]` is the public student page; `demo` is served from `DEMO_LESSON` without a database. A saved lesson is shared from the Share popover in the studio header (`ShareLessonButton`, `setLessonSharingAction` sets `isPublic`, copy in `SHARE_LESSON`); an unshared slug is a 404, and every shared lesson except the demo is unlisted with `SEO.noIndex`. `LessonPlayback` (with `useLessonPlayback`) shares one audio element between the audio panel and the script: a line's play button seeks to its `lineTimings` start and a `requestAnimationFrame` watch pauses at its end; the line under the playhead gets `aria-current` and a `bg-brand/15` tint. Lines without a timing get no button. The demo's audio is a fixed R2 object (`demoAudioKey`, served by `getDemoLesson`) made once with the same pipeline, and its timings and length live in `DEMO_LESSON`; change the demo lines and both must be made again.

## Server layer (`app/_server`)

- Every file starts with `import "server-only"` (actions with `"use server"`). Env is validated per area in `env.ts` on first use and throws one clear message.
- Prisma generator: `prisma-client`, `runtime = "cloudflare"`, `compilerBuild = "small"`, output `generated/prisma` (gitignored). `DATABASE_URL` is Neon's pooled URL; `DIRECT_URL` is only for migrations. Do not upgrade to Prisma 8 until Better Auth supports it.
- Parse every boundary input (actions, stored JSON columns, env) with the schemas in `app/_lib/schemas`. Expected failures return `Result` with `{ code, message }`; only misconfiguration throws. Every query filters by the session `userId`.
- Generation jobs move only along `GENERATION_JOB_TRANSITIONS`, enforced with a conditional `updateMany`. The daily cap counts non failed jobs since 00:00 Asia/Bangkok (`DAILY_GENERATION_LIMIT`, default 20).
- R2 keys come from `storage-keys.ts`. Deleting a lesson deletes the row first, then every stored key and anything left under the lesson prefix.
- Audio generation (`generation.ts`, actions in `generation-actions.ts`, driven by `useAudioGeneration`): `speechGroups` pairs the speakers who have lines (in speaker order) and gives each pair its lines in lesson order, at most `TTS_MAX_LINES_PER_REQUEST` per group. Generate saves the script, then `startGeneration` checks the quota, fails older unfinished jobs of that lesson, moves a new job to `PROCESSING` and returns the groups with no stored audio; `voiceGroups` voices up to `TTS_REQUESTS_PER_BATCH` groups in parallel per call (the client runs server actions one at a time); `finishGeneration` cuts each group's audio back into lines with `splitSpeech` (`app/_lib/speech-split.ts`: silent gaps found per 10 ms frame, then the gaps closest to where each line should end by its length, chosen with a small dynamic program; even cuts if there are too few gaps), stitches the lines in lesson order with `stitchWav` (24 kHz mono 16 bit PCM, one 44 byte header, no ffmpeg) and the teacher's pause, uploads `<jobId>.wav`, completes the job, saves `audioKey`, `durationSeconds` and `lineTimings`, then deletes the old WAV and unused group audio. Group audio lives at `segments/<fingerprint>.pcm` under the lesson prefix, where the fingerprint hashes model, language, voices, styles and texts, so a pair whose lines did not change is reused. A job older than `GENERATION_JOB_MAX_AGE_MS` stops. Gemini calls go through `gemini.ts` only (multi speaker `speech_config.speakers` for a pair, a single voice otherwise, `speech_metadata` per turn, raw `audio/l16`, `store: false`, SDK retries off, own backoff on 408, 429 and 5xx); a 429 shows the usage limit message.
- Claude drafting (`drafting.ts`, `claude.ts`, actions in `drafting-actions.ts`): `askClaudeForJson` calls `client.beta.messages.parse` with `CLAUDE_MODEL` (`claude-opus-5-6`, which needs 30-day data retention), `output_config` effort `medium` and a `betaZodOutputFormat` schema, plus `fallbacks: "default"` under `CLAUDE_FALLBACK_BETA`; it checks `stop_reason` (`refusal`, anything but `end_turn`) before using `parsed_output` and maps SDK error classes to `DRAFT_ERRORS`. `draftLesson` writes a dialogue from a topic, level, speaker count, length and translation language; `fillLineNotes` returns romanization and translation per line number for the teacher's own lines. Both clip every field to the script limits, must pass `lessonScriptSchema`, and count against `DAILY_DRAFT_LIMIT` (20) in the `DraftRequest` table (since 00:00 Asia/Bangkok, recorded on success). Romanization style per language lives in `ROMANIZATION_STYLES`; the prompt marks the teacher's topic and dialogue with tags.

## Architecture diagram

- `app/_constants/architecture.ts` is the single model. `bun run diagram` writes `docs/mork-architecture.excalidraw`; never edit that file by hand. The landing page no longer renders it. `scripts/build-architecture-svg.ts` (roughjs, a dev dependency, with each element's seed and the Excalifont file) then renders that file to `docs/mork-architecture.svg`, the README's diagram; arrow labels paint last over a background box. The README also keeps a Mermaid version in a `<details>` block; update it when the model changes. Never export the diagram by loading Excalidraw from a CDN.
- Required arrow labels: `Auth Session`, `SQL Queries`, `Structured Script JSON`, `24kHz PCM Audio`, `S3 Upload`, `Zero-Egress Playback`.

## SEO, share image and README

- `app/opengraph-image.tsx` draws the 1200x630 link preview, a hand drawn whiteboard sketch, from `OG_IMAGE` (`app/_constants/og-image.ts`: every shape, label, seed and position) with pieces in `app/_components/og`. Shapes come from roughjs (`app/_lib/og-sketch.ts`, fixed seeds, so every build matches); text uses `app/_fonts/Excalifont-Regular.ttf`, converted from the woff2 with its GSUB table removed because Satori's font parser rejects it. Satori rules: inline styles, flex only, never pass an `undefined` style value, literal `process.cwd()` file paths so tracing stays small. Arrows start below labels, never through them. It is prerendered at build. After changing it, run a production build, save `/opengraph-image` to `.github/assets/banner.png` (the README banner) and update the README alt text.
- `app/robots.ts` and `app/sitemap.ts` read `SEO` in `app/_constants/seo.ts`. Public pages set a canonical link; the dashboard layout, one time code pages and missing lessons use `SEO.noIndex`.
- `README.md` follows the layout of naked-vivi's hotel-del-luna README (intro, live link, banner, How I built it, Architecture, SEO, Features, Tech stack, Project structure, Getting started, Deployment, License), with no em dashes and no screenshots section until the product is complete. Keep its status note honest about what is not built yet. `LICENSE` is MIT.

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
- shadcn components: after `bunx shadcn add`, never overwrite `button.tsx` (answer no); it carries the `brand` variant and the 44px sizes. shadcn has no react-icons option, so `components.json` still says lucide: swap every icon a new component imports to its `react-icons/tb` match and keep `lucide-react` uninstalled.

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
