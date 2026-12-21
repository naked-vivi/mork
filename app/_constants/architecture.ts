import {
  siAnthropic,
  siBetterauth,
  siClaude,
  siCloudflare,
  siGooglegemini,
  siNeon,
  siNextdotjs,
  siPrisma,
} from "simple-icons";

export const ARCHITECTURE_COLORS = {
  canvas: "#121215",
  hairline: "#27272a",
  text: "#fafafa",
  muted: "#a1a1aa",
  edge: "#a1a1aa",
  edgeLabel: "#e4e4e7",
} as const;

export const ARCHITECTURE_TONES: Readonly<Record<ArchitectureTone, ArchitectureToneStyle>> = {
  user: { stroke: "#818cf8", fill: "#1d1e2c", frameFill: "#17171f" },
  edge: { stroke: "#f59e5b", fill: "#29201c", frameFill: "#1c1818" },
  server: { stroke: "#a1a1aa", fill: "#202024", frameFill: "#18181c" },
  ai: { stroke: "#2dd4bf", fill: "#152526", frameFill: "#131b1d" },
  storage: { stroke: "#e2b86b", fill: "#27231e", frameFill: "#1b1919" },
  external: { stroke: "#e7a3c9", fill: "#272027", frameFill: "#1c191d" },
};

export const ARCHITECTURE_TYPE = {
  title: 32,
  subtitle: 16,
  groupTitle: 15,
  groupNote: 13,
  nodeTitle: 19,
  nodeDetail: 15,
  edgeLabel: 14,
  legendTitle: 15,
  legendItem: 14,
  lineHeight: 1.3,
  charWidth: 0.54,
  baseline: 0.82,
} as const;

export const ARCHITECTURE_SPACING = {
  nodePadding: 14,
  titleGap: 6,
  groupPadding: 14,
  groupNoteGap: 4,
  logoSize: 22,
  labelPadX: 6,
  labelPadY: 4,
  nodeRadius: 14,
  frameRadius: 18,
  arrowHead: 11,
  arrowHeadAngle: 26,
  legendRow: 26,
  legendSwatch: 16,
  legendGap: 12,
  legendArrow: 34,
} as const;

export const ARCHITECTURE_ROUGH = {
  roughness: 1,
  bowing: 1,
  nodeStroke: 1.4,
  frameStroke: 1.1,
  edgeStroke: 1.4,
  dash: "7 7",
} as const;

export const ARCHITECTURE_LOGOS: Readonly<Record<ArchitectureLogoSlug, ArchitectureLogo>> = {
  nextdotjs: { title: siNextdotjs.title, path: siNextdotjs.path, color: "#fafafa" },
  betterauth: { title: siBetterauth.title, path: siBetterauth.path, color: "#fafafa" },
  prisma: { title: siPrisma.title, path: siPrisma.path, color: "#fafafa" },
  claude: { title: siClaude.title, path: siClaude.path, color: `#${siClaude.hex}` },
  anthropic: { title: siAnthropic.title, path: siAnthropic.path, color: "#fafafa" },
  googlegemini: { title: siGooglegemini.title, path: siGooglegemini.path, color: `#${siGooglegemini.hex}` },
  neon: { title: siNeon.title, path: siNeon.path, color: `#${siNeon.hex}` },
  cloudflare: { title: siCloudflare.title, path: siCloudflare.path, color: `#${siCloudflare.hex}` },
};

const USERS = { x: 24, width: 236 } as const;
const WORKER = { x: 380, width: 602 } as const;
const SERVER_COLUMN = { x: WORKER.x + 26, width: 236 } as const;
const AI = { x: SERVER_COLUMN.x + SERVER_COLUMN.width + 30, width: 284 } as const;
const AI_BOX = { x: AI.x + 18, width: AI.width - 36 } as const;
const EXTERNAL = { x: 1192, width: 304 } as const;
const EXTERNAL_BOX = { x: EXTERNAL.x + 20, width: EXTERNAL.width - 40 } as const;
const USER_BOX = { x: USERS.x + 16, width: USERS.width - 32 } as const;
const SERVER_MID = SERVER_COLUMN.x + SERVER_COLUMN.width / 2;
const AI_MID = AI_BOX.x + AI_BOX.width / 2;
const USER_MID = USER_BOX.x + USER_BOX.width / 2;
const USER_RIGHT = USER_BOX.x + USER_BOX.width;
const SERVER_RIGHT = SERVER_COLUMN.x + SERVER_COLUMN.width;
const AI_RIGHT = AI_BOX.x + AI_BOX.width;
const FRAME_TOP = 136;
const ROW = { next: 206, auth: 334, prisma: 462, claude: 236, gemini: 358, stitcher: 480, storage: 724 } as const;
const BOX_HEIGHT = 104;
const STORAGE_FRAME_TOP = 684;
const PLAYBACK_Y = 898;

export const ARCHITECTURE: ArchitectureModel = {
  title: "mork architecture",
  subtitle: "How a written dialogue becomes one two-voice lesson, from the teacher's editor to a student's playback.",
  summary:
    "Browsers talk to a Next.js app running on a Cloudflare Worker pinned near Singapore. The Worker checks sessions with Better Auth, stores data in Neon PostgreSQL through Prisma, asks the Claude API for structured scripts, asks the Gemini TTS API for speech, stitches the audio in memory and stores it in Cloudflare R2, where students play it.",
  width: 1520,
  height: 940,
  groups: [
    { id: "users", title: "Browsers", tone: "user", x: USERS.x, y: FRAME_TOP, width: USERS.width, height: 716 },
    {
      id: "worker",
      title: "Cloudflare Worker (OpenNext)",
      note: "placement pinned to gcp:asia-southeast1 so Gemini calls never leave from Myanmar",
      tone: "edge",
      x: WORKER.x,
      y: FRAME_TOP,
      width: WORKER.width,
      height: 488,
    },
    { id: "ai", title: "AI orchestration (server only)", tone: "ai", x: AI.x, y: 196, width: AI.width, height: 408 },
    {
      id: "storage",
      title: "Storage",
      tone: "storage",
      x: WORKER.x,
      y: STORAGE_FRAME_TOP,
      width: WORKER.width,
      height: 168,
    },
    { id: "external", title: "External AI APIs", tone: "external", x: EXTERNAL.x, y: FRAME_TOP, width: EXTERNAL.width, height: 378 },
  ],
  nodes: [
    {
      id: "teacher",
      title: "Teacher browser",
      details: [
        "Next.js App Router UI",
        "script editor",
        "voice picker",
        "MediaRecorder capture",
        "Thai + Myanmar fonts",
        "lesson library",
      ],
      tone: "user",
      x: USER_BOX.x,
      y: ROW.next,
      width: USER_BOX.width,
      height: ROW.auth + BOX_HEIGHT - ROW.next,
    },
    {
      id: "student",
      title: "Student browser",
      details: ["/s/[slug] lesson page", "script + audio player"],
      tone: "user",
      x: USER_BOX.x,
      y: ROW.storage,
      width: USER_BOX.width,
      height: BOX_HEIGHT,
    },
    {
      id: "next",
      title: "Next.js server",
      details: ["App Router pages", "route handlers, actions"],
      tone: "server",
      logo: "nextdotjs",
      x: SERVER_COLUMN.x,
      y: ROW.next,
      width: SERVER_COLUMN.width,
      height: BOX_HEIGHT,
    },
    {
      id: "auth",
      title: "Better Auth",
      details: ["email + password", "httpOnly session cookie"],
      tone: "server",
      logo: "betterauth",
      x: SERVER_COLUMN.x,
      y: ROW.auth,
      width: SERVER_COLUMN.width,
      height: BOX_HEIGHT,
    },
    {
      id: "prisma",
      title: "Prisma Client",
      details: ["one client per request", "Neon serverless adapter"],
      tone: "server",
      logo: "prisma",
      x: SERVER_COLUMN.x,
      y: ROW.prisma,
      width: SERVER_COLUMN.width,
      height: BOX_HEIGHT,
    },
    {
      id: "claude-client",
      title: "Script drafting",
      details: ["@anthropic-ai/sdk", "notes in, script JSON out"],
      tone: "ai",
      logo: "claude",
      x: AI_BOX.x,
      y: ROW.claude,
      width: AI_BOX.width,
      height: BOX_HEIGHT,
    },
    {
      id: "gemini-client",
      title: "Speech synthesis",
      details: ["@google/genai", "two speakers per request"],
      tone: "ai",
      logo: "googlegemini",
      x: AI_BOX.x,
      y: ROW.gemini,
      width: AI_BOX.width,
      height: BOX_HEIGHT,
    },
    {
      id: "stitcher",
      title: "WAV stitcher",
      details: ["24 kHz mono, 16 bit PCM", "in memory, no ffmpeg"],
      tone: "ai",
      x: AI_BOX.x,
      y: ROW.stitcher,
      width: AI_BOX.width,
      height: BOX_HEIGHT,
    },
    {
      id: "neon",
      title: "Neon PostgreSQL",
      details: ["users, lessons, scripts", "jobs + daily quotas"],
      tone: "storage",
      logo: "neon",
      x: SERVER_COLUMN.x,
      y: ROW.storage,
      width: SERVER_COLUMN.width,
      height: BOX_HEIGHT,
    },
    {
      id: "r2",
      title: "Cloudflare R2",
      details: ["lesson audio files", "S3 SDK, zero egress"],
      tone: "storage",
      logo: "cloudflare",
      x: AI_BOX.x,
      y: ROW.storage,
      width: AI_BOX.width,
      height: BOX_HEIGHT,
    },
    {
      id: "claude-api",
      title: "Claude API",
      details: ["Anthropic", "drafting + note parsing", "translation, romanization", "vocab notes"],
      tone: "external",
      logo: "anthropic",
      x: EXTERNAL_BOX.x,
      y: ROW.next,
      width: EXTERNAL_BOX.width,
      height: 144,
    },
    {
      id: "gemini-api",
      title: "Gemini TTS API",
      details: ["Google", "two-speaker synthesis", "voice replication"],
      tone: "external",
      logo: "googlegemini",
      x: EXTERNAL_BOX.x,
      y: 370,
      width: EXTERNAL_BOX.width,
      height: 124,
    },
  ],
  edges: [
    { id: "request", from: "teacher", to: "next", label: "Dialogue", points: [[USER_RIGHT, 258], [SERVER_COLUMN.x, 258]] },
    { id: "session", from: "teacher", to: "auth", label: "Auth Session", twoWay: true, points: [[USER_RIGHT, 386], [SERVER_COLUMN.x, 386]] },
    { id: "next-auth", from: "next", to: "auth", points: [[SERVER_MID, ROW.next + BOX_HEIGHT], [SERVER_MID, ROW.auth]] },
    { id: "auth-prisma", from: "auth", to: "prisma", points: [[SERVER_MID, ROW.auth + BOX_HEIGHT], [SERVER_MID, ROW.prisma]] },
    { id: "next-ai", from: "next", to: "claude-client", points: [[SERVER_RIGHT, 280], [AI_BOX.x, 280]] },
    { id: "script", from: "claude-api", to: "claude-client", label: "Structured Script JSON", points: [[EXTERNAL_BOX.x, 296], [AI_RIGHT, 296]] },
    { id: "claude-gemini", from: "claude-client", to: "gemini-client", points: [[AI_MID, ROW.claude + BOX_HEIGHT], [AI_MID, ROW.gemini]] },
    { id: "pcm", from: "gemini-api", to: "gemini-client", label: "24kHz PCM Audio", points: [[EXTERNAL_BOX.x, 416], [AI_RIGHT, 416]] },
    { id: "gemini-stitcher", from: "gemini-client", to: "stitcher", points: [[AI_MID, ROW.gemini + BOX_HEIGHT], [AI_MID, ROW.stitcher]] },
    { id: "upload", from: "stitcher", to: "r2", label: "S3 Upload", points: [[AI_MID, ROW.stitcher + BOX_HEIGHT], [AI_MID, ROW.storage]] },
    { id: "sql", from: "prisma", to: "neon", label: "SQL Queries", points: [[SERVER_MID, ROW.prisma + BOX_HEIGHT], [SERVER_MID, ROW.storage]] },
    {
      id: "playback",
      from: "r2",
      to: "student",
      label: "Zero-Egress Playback",
      points: [
        [AI_MID, ROW.storage + BOX_HEIGHT],
        [AI_MID, PLAYBACK_Y],
        [USER_MID, PLAYBACK_Y],
        [USER_MID, ROW.storage + BOX_HEIGHT],
      ],
    },
  ],
  legend: {
    x: EXTERNAL.x,
    y: 560,
    title: "Colour key",
    items: [
      { tone: "user", label: "Browser" },
      { tone: "edge", label: "Cloudflare Worker" },
      { tone: "server", label: "App server" },
      { tone: "ai", label: "AI orchestration" },
      { tone: "storage", label: "Storage" },
      { tone: "external", label: "External API" },
    ],
    arrowLabel: "request or data flow",
  },
  flow: [
    "The teacher's browser sends the dialogue and chosen voices to the Next.js server, which runs on a Cloudflare Worker pinned near Singapore.",
    "Better Auth checks the session cookie on every request (Auth Session), and Prisma reads and writes users, lessons and jobs in Neon PostgreSQL (SQL Queries).",
    "The Claude API turns raw notes into a structured two-speaker script (Structured Script JSON).",
    "The Gemini TTS API speaks up to two voices per request and returns raw audio (24kHz PCM Audio).",
    "The WAV stitcher joins the clips in memory and uploads one file to Cloudflare R2 (S3 Upload).",
    "Students open the lesson page at /s/[slug] and play the audio straight from R2 (Zero-Egress Playback).",
  ],
};
