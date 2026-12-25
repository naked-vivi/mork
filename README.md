# Mork

**Dialogue audio for language teachers · one teacher, a full cast.** Mork turns a written dialogue, with up to four speakers, into one lesson audio file with a distinct voice for each speaker, and gives students a page where they can replay it with the script beside them.

**Live site:** [mork.vivianaein.dev](https://mork.vivianaein.dev). Create an account with your email to write a dialogue, or open the [demo lesson](https://mork.vivianaein.dev/s/demo) to see what students get.

<img src=".github/assets/banner.png" alt="mork: one teacher, a full cast. A hand drawn sketch: dialogue.txt with lines for Ploy, Tawan and Nok, an arrow to a voice for each speaker, and arrows into a yellow lesson.wav box, one link for the whole class." width="100%" />

## Table of contents

- [How I built it](#how-i-built-it)
- [Architecture](#architecture)
- [SEO and sharing](#seo-and-sharing)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [License](#license)

## How I built it

Mork started with one teacher. She teaches Thai in Myanmar, and for every dialogue in her lessons she recorded every speaker herself, then recorded the whole thing again whenever a tone slipped. The AI voices that read Thai well could do this for her, but Gemini is blocked in Myanmar.

So I built a website she can open like any other page, and moved everything that talks to AI to the server:

1. **Working around the block:** the browser never calls Gemini or Claude. The app runs on a Cloudflare Worker pinned to Singapore, so a teacher in Myanmar gets AI voices with no VPN and nothing to install.
2. **A studio for dialogues:** paste a conversation as `Name: line`, and Mork splits it into its speakers, up to four. Each speaker gets a name, a voice and a note on how to deliver the lines, lines can be reordered, and the draft saves to your library.
3. **A page for students:** a switch in the studio shares a lesson as a link students open with no account, with the script, how to say each line, what it means, a short word list and the audio. Turning the switch off closes the link, and shared lessons stay out of search engines. Students can tap any line to hear just that line, and the line being spoken lights up while the whole dialogue plays. The [demo lesson](https://mork.vivianaein.dev/s/demo), a Thai conversation at a coffee shop, runs without a database and has real audio to try it on.
4. **Accounts done properly:** sign up with an email and a password, then confirm a 6 digit code sent by email. A forgotten password is reset the same way, with a code, a new password and a confirmation, and the messages never reveal which emails have an account.
5. **A landing page with motion:** a blur in headline, a rotating card wheel, a dithered trail that follows the mouse, a case study told in plain words, and testimonials that only ever come from real, published quotes.
6. **Audio in one click, on the free Gemini tier:** Gemini can hold two voices in one request, so Mork voices each pair of speakers together and a two person dialogue costs a single request. The Worker finds the pauses in that audio, using each line's length to tell a break between lines from a pause inside one, cuts it back into lines, joins them with the pause the teacher picked, records where every line starts, and saves the WAV to R2. Parts that did not change are kept, so fixing one line only voices its pair again.
7. **Drafting with Claude:** describe a scene, pick the level, the number of speakers, the length and the language for translations, and Claude writes the dialogue with how to say each line, what it means, a summary and a word list. For a dialogue the teacher wrote, Fill in what's missing adds only the romanization and translations that are empty. Replies come back as JSON that must match a schema, and each teacher gets 20 drafts a day.
8. **Asking teachers for feedback:** once a teacher has made their first audio, the library asks how Mork is working for them, with a Not now that waits 30 days. Feedback has a star rating, a quote, the name and role to show and a consent box. It waits for review, can send the reviewer an email with a link, and reaches the testimonials on the landing page only once an admin publishes it on the review page; editing it sends it back for review.

## Architecture

<img src="docs/mork-architecture.svg" alt="Mork architecture: the teacher's browser sends the dialogue and auth session to a Next.js server on a Cloudflare Worker; Better Auth and Prisma talk to Neon PostgreSQL; script drafting with Claude, speech synthesis with Gemini and a WAV stitcher run on the server and upload audio to Cloudflare R2, which students play back with zero egress." width="100%" />

<details>
<summary>The same diagram as text (Mermaid)</summary>

```mermaid
flowchart LR
  subgraph Browsers
    teacher[Teacher browser]
    student[Student browser]
  end
  subgraph Worker["Cloudflare Worker (OpenNext)"]
    next[Next.js server]
    auth[Better Auth]
    prisma[Prisma Client]
  end
  subgraph AI["AI orchestration (server only)"]
    drafting[Script drafting]
    speech[Speech synthesis]
    stitcher[WAV stitcher]
  end
  subgraph Storage
    neon[(Neon PostgreSQL)]
    r2[(Cloudflare R2)]
  end
  subgraph External["External AI APIs"]
    claudeApi[Claude API]
    geminiApi[Gemini TTS API]
  end
  teacher -->|Dialogue| next
  teacher <-->|Auth Session| auth
  next --> auth
  auth --> prisma
  prisma -->|SQL Queries| neon
  next --> drafting
  claudeApi -->|Structured Script JSON| drafting
  drafting --> speech
  geminiApi -->|24kHz PCM Audio| speech
  speech --> stitcher
  stitcher -->|S3 Upload| r2
  r2 -->|Zero-Egress Playback| student
```

</details>

The drawing comes from [`docs/mork-architecture.excalidraw`](docs/mork-architecture.excalidraw), which you can open and edit in [Excalidraw](https://excalidraw.com). Both files are built from the model in `app/_constants/architecture.ts` with `bun run diagram`.

## SEO and sharing

- Every page shares one link preview image, drawn in code by [`app/opengraph-image.tsx`](app/opengraph-image.tsx) and shown above as this README's banner
- Public pages have their own title, description and canonical link, plus a sitemap and robots rules
- Signed in pages, one time code pages and the API are kept out of search results
- An app icon, an Apple touch icon and a web manifest, so Mork can be added to a phone's home screen

## Features

**Writing a lesson**
- A studio where you write or paste a dialogue line by line, with one speaker or up to four
- Paste text in the `Name: line` format and Mork splits it into its speakers, adding one for every new name
- Add or remove speakers as the scene changes; a speaker can be removed once their lines are moved or deleted
- A name, a voice and a delivery note for each speaker, like "friendly, slow and clear", with lines you can reorder or remove
- A pause setting between lines, and a draft that saves to your library
- Draft a dialogue with Claude from a topic and level, or fill in the romanization, translations, summary and word list your own dialogue is missing
- Edit the level, summary and word list students see
- Generate audio in one request for a one or two person dialogue, two for three or four, then play or download the WAV; generating again only voices the pair whose lines changed
- Any language Gemini speech supports, with Thai and Burmese in mind

**Your library**
- Every dialogue in one list, with a search, its line count, its length and its status
- A meter for how many generations are left today, which resets at midnight Bangkok time
- Delete a lesson and everything stored for it goes too

**Voices and settings**
- A grid of prebuilt voices to choose from for each speaker
- A recorder to try a voice sample in the browser, with a consent switch for how it may be used; saving samples is not connected yet
- Lesson defaults such as the language and showing how to say each line, plus light, dark and system themes

**Feedback**
- A Feedback page with a star rating, a quote, the name and role to show and a consent box; edit or remove it any time
- A request in the library after a teacher's first audio, which can wait 30 days
- Nothing reaches the landing page until it is reviewed and published
- A review page for admins with publish, unpublish and delete, and a count of what is waiting in the sidebar; make an account an admin by setting its `role` to `admin` in the `user` table

**Students**
- Share a lesson from the studio with one switch, then copy its link or open it; turn the switch off to close the link
- A page for every shared lesson with the dialogue, how to say each line, what it means, a word list and the audio, kept out of search engines
- Tap a line to hear just that line, as many times as you like; while the whole dialogue plays, the current line is highlighted
- No account needed to listen

**Accounts**
- Sign up with an email and password, confirmed by a 6 digit code sent by email
- Passwords need at least 6 characters with an uppercase letter, a lowercase letter, a number and a symbol, checked on the server too
- Signing up again with an email that already has an account stops right away with a clear message, and every error shows as a toast
- Forgot password with a code, then a new password typed twice
- Google and Facebook sign in, switched on as soon as their keys are set, with clear messages when a provider says no
- Connect or disconnect Google and Facebook from Settings, and sign in with whichever you like; the last way to sign in always stays
- Change your password from Settings, which signs out every other device and emails you about it
- A welcome email once your address is confirmed, all emails in one branded template
- Messages that never reveal which emails have an account

**Experience**
- Light and dark themes that follow your device, with a toggle in the corner
- A layout that works from phones to wide screens, with motion that respects reduced motion settings

## Tech stack

- [Next.js](https://nextjs.org) 16 with the App Router, React 19 and TypeScript
- [Better Auth](https://www.better-auth.com) for email and password accounts, email codes and Google or Facebook sign in
- [Prisma](https://www.prisma.io) 7 on [Neon](https://neon.tech) Postgres
- [Cloudflare R2](https://developers.cloudflare.com/r2) for lesson audio
- [Gemini](https://ai.google.dev) speech (`gemini-3.8-flash-tts`) for generation, called only from the server; [Claude](https://www.anthropic.com/claude) (`claude-opus-5-6`, structured outputs) for drafting, also server only
- [Resend](https://resend.com) for the code emails
- [Tailwind CSS](https://tailwindcss.com) 4 with [shadcn/ui](https://ui.shadcn.com) on [Radix UI](https://www.radix-ui.com)
- [React Hook Form](https://react-hook-form.com) and [Zod](https://zod.dev) for forms and validation
- [Motion](https://motion.dev), [Lenis](https://lenis.darkroom.engineering) and [Paper Shaders](https://shaders.paper.design) for animation
- Hosted on [Cloudflare Workers](https://workers.cloudflare.com) with [OpenNext](https://opennext.js.org/cloudflare), built with [Bun](https://bun.sh)

## Project structure

```text
app/
  (auth)/              Sign in, sign up, verify email, forgot and reset password
  (dashboard)/         Library, studio, voices and settings, for signed in teachers
  (marketing)/         Landing page, terms and privacy
  (public)/s/[slug]/   Public lesson pages, with /s/demo served without a database
  api/auth/            Better Auth route
  _components/
    auth/              Auth pages, fields, code input and the showcase panel
    brand/             Mork mark and provider logos
    dashboard/         Sidebar, top bar, library rows and the quota meter
    lesson/            Student page: script, audio panel and word list
    marketing/         Landing page sections, carousels and testimonials
    og/                Pieces of the link preview image
    settings/          Lesson defaults and theme
    studio/            Script editor, speakers, voices and paste import
    voices/            Prebuilt voices, voice sets and the recorder
    shared/, ui/       Shared pieces and shadcn/ui building blocks
  _constants/          All copy, limits, motion values and the architecture model
  _hooks/              Client hooks
  _lib/                Pure helpers and Zod schemas
  _server/             Server only code: auth, database, email, storage, quota, lessons and actions
  _styles/, _fonts/    Global styles, theme tokens and font files
  opengraph-image.tsx  Link preview image
  robots.ts, sitemap.ts, manifest.ts
prisma/                Schema and migrations
scripts/               Build the architecture diagram
docs/                  The architecture diagram, as an Excalidraw file and an SVG
types/                 Shared TypeScript types
proxy.ts               Sends signed out visitors from private pages to sign in
wrangler.jsonc         Cloudflare Workers settings: Singapore placement and the custom domain
open-next.config.ts    OpenNext settings for Cloudflare
.github/assets/        README banner
```

## Getting started

```bash
git clone git@github.com:naked-vivi/mork.git
cd mork
bun install
cp .env.example .env.local
bun run db:generate
bun run db:migrate
bun run dev
```

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the dev server at http://localhost:15823 |
| `bun run lint` | Run ESLint |
| `bun run typecheck` | Generate route types, then run TypeScript |
| `bun run db:generate` | Generate the Prisma client into `generated/prisma` |
| `bun run db:migrate` | Create and apply migrations in development |
| `bun run db:deploy` | Apply existing migrations to a database |
| `bun run diagram` | Rebuild the architecture diagram in `docs/` (Excalidraw file and SVG) |
| `bun run preview` | Build for Cloudflare and run it locally in the Workers runtime |
| `bun run deploy` | Build for Cloudflare and deploy with Wrangler |
| `bun run cf-typegen` | Regenerate Cloudflare types after changing `wrangler.jsonc` |
| `bun run email:preview` | Write every email to `.email-preview/` to open in a browser |

### Environment variables

| Variable | What it is |
| --- | --- |
| `DATABASE_URL` | Neon's pooled connection string, used by the app |
| `DIRECT_URL` | Neon's direct connection string, used only for migrations |
| `BETTER_AUTH_SECRET` | A long random string that signs sessions |
| `BETTER_AUTH_URL` | The site's own address, `http://localhost:15823` in development |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional, turn on Google sign in |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | Optional, turn on Facebook sign in |
| `RESEND_API_KEY` | A Resend key with sending access, for code emails |
| `EMAIL_FROM` | The sender, for example `Mork <no-reply@vivianaein.dev>` |
| `FEEDBACK_REVIEW_EMAIL` | Optional: where new feedback is sent for review |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | Cloudflare R2 credentials |
| `R2_BUCKET`, `R2_PUBLIC_BASE_URL` | The bucket name and its public address for playback |
| `GEMINI_API_KEY` | Gemini key for speech, used only on the server |
| `ANTHROPIC_API_KEY` | Claude key for drafting scripts, used only on the server |
| `DAILY_GENERATION_LIMIT` | How many generations each teacher gets per day, 20 by default |

Without `RESEND_API_KEY`, `bun run dev` prints each code in the terminal instead of sending an email. Every other environment refuses to start auth until both email values are set. Each area checks its own variables the first time it runs and names any that are missing.

The OAuth redirect addresses for Google and Facebook are `<BETTER_AUTH_URL>/api/auth/callback/google` and `/api/auth/callback/facebook`.

### Database

Mork uses a Neon Postgres database through Prisma. Put the pooled string in `DATABASE_URL` and the direct one in `DIRECT_URL`, then run `bun run db:migrate` to create the tables for accounts, lessons, generation jobs, voices, voice sets, settings and testimonials.

Testimonials appear on the landing page only once a real quote is published: add a row to the `Testimonial` table with `bunx --bun prisma studio`, with a name, a role, the quote, its language, an optional rating from 1 to 5, and a `publishedAt` date.

## Deployment

The site runs on [Cloudflare Workers](https://workers.cloudflare.com) through the [OpenNext](https://opennext.js.org/cloudflare) adapter:

- **Deploy:** `bun run deploy` builds with OpenNext and deploys with Wrangler
- **Secrets:** add every variable above except `DIRECT_URL` with `wrangler secret put`, with `BETTER_AUTH_URL` set to the live address
- **Region:** `placement.region` in [`wrangler.jsonc`](wrangler.jsonc) pins the Worker to `gcp:asia-southeast1`, so Gemini is reachable for teachers in Myanmar
- **Domain:** the custom domain is a route in `wrangler.jsonc`, so Wrangler connects it on deploy
- **Plan:** the Worker is about 4 MB compressed and hashes passwords on sign in, so it needs the Workers Paid plan

The banner at the top is a snapshot of the link preview image. Regenerate it after changing that image.

## License

Released under the [MIT License](LICENSE).
