import {
  AudioLines,
  BookOpen,
  ClipboardPaste,
  FilePenLine,
  Gauge,
  Languages,
  Link2,
  MessagesSquare,
  Mic,
  Share2,
} from "lucide-react";
import { SITE } from "@/app/_constants/site";

export const HERO = {
  title: "Two Voices One Lesson",
  subtitle: [
    { text: "Paste a script", chip: "rounded" },
    { text: "&" },
    { text: "hear two voices", chip: "pill" },
    { text: "Skip" },
    { text: "re-recording", chip: "rounded" },
    { text: "every line you teach." },
  ],
  statement: ["Turn a Recording Session", "Into One Click"],
  cta: { label: "Try Live Demo", href: SITE.demoPath },
} as const satisfies { title: string; subtitle: readonly HeroChip[]; statement: readonly string[]; cta: NavLink & { label: string } };

export const WHEEL_CARDS: readonly WheelCard[] = [
  { label: "Thai Dialogue", art: { type: "glyph", text: "สวัสดี", lang: "th" } },
  { label: "Burmese Lessons", art: { type: "glyph", text: "မင်္ဂလာပါ", lang: "my" } },
  { label: "Two Voices", art: { type: "icon", icon: MessagesSquare } },
  { label: "Voice Replication", art: { type: "icon", icon: Mic } },
  { label: "Script Drafting", art: { type: "icon", icon: FilePenLine } },
  { label: "Romanization", art: { type: "glyph", text: "sà-wàt-dii", lang: "en" } },
  { label: "Translation", art: { type: "icon", icon: Languages } },
  { label: "Vocabulary Notes", art: { type: "icon", icon: BookOpen } },
  { label: "Speed Control", art: { type: "icon", icon: Gauge } },
  { label: "24 kHz Audio", art: { type: "waveform" } },
  { label: "Shareable Lessons", art: { type: "icon", icon: Link2 } },
];

export const STEPS = {
  title: "Get Started",
  items: [
    {
      icon: ClipboardPaste,
      title: "Paste the dialogue",
      description: "Write it line by line or paste it as Name: text. Claude can draft one from a topic and level.",
    },
    {
      icon: AudioLines,
      title: "Pick two voices",
      description: "Choose from 30 Gemini voices or record your own, then describe how each speaker should sound.",
    },
    {
      icon: Share2,
      title: "Share one link",
      description: "Mork stitches one audio file and gives students a lesson page they can replay at home.",
    },
  ],
} as const satisfies { title: string; items: readonly StepItem[] };

export const FEATURES = {
  title: "Built for the classroom",
  description: "Mork keeps every line editable, so fixing a tone never means recording the whole dialogue again.",
  cta: { label: "Open Studio", href: SITE.studioPath },
  items: [
    {
      number: "01",
      title: "Two speakers, one file",
      description: "Each speaker gets a distinct voice, and the whole conversation arrives as a single 24 kHz WAV.",
      art: "script",
    },
    {
      number: "02",
      title: "Fix one line, not the take",
      description: "If a tone comes out wrong, regenerate that line alone and Mork stitches the file again.",
      art: "regenerate",
    },
    {
      number: "03",
      title: "Lessons students replay",
      description: "Every lesson gets a public page with the script, romanization, translation and audio.",
      art: "lesson",
    },
  ],
} as const satisfies { title: string; description: string; cta: NavLink & { label: string }; items: readonly FeatureItem[] };

export const STATS = {
  title: "Numbers Behind Every Lesson",
  items: [
    { value: 130, suffix: "+", label: "Languages Supported" },
    { value: 30, suffix: "", label: "Prebuilt Voices" },
    { value: 24, suffix: "kHz", label: "Audio Quality" },
    { value: 20, suffix: "/day", label: "Free Generations" },
  ],
} as const satisfies { title: string; items: readonly StatItem[] };

export const CASE_STUDY = {
  title: "From Problem to Product",
  slides: [
    {
      title: "Every Dialogue Recorded by Hand",
      description:
        "A Thai teacher voiced both speakers of every classroom dialogue herself and recorded again whenever a tone slipped.",
      label: "Client problem",
      detail: "A language classroom in Myanmar",
    },
    {
      title: "Gemini Is Blocked Where She Teaches",
      description: "Google AI Studio and the Gemini API are unavailable in Myanmar, so her browser can never call Gemini directly.",
      label: "Constraint",
      detail: "Regional access",
    },
    {
      title: "Every AI Call Leaves From Singapore",
      description: "Gemini and Claude run on a Cloudflare Worker pinned to a Singapore region, behind one Next.js app.",
      label: "Technical choice",
      detail: "Cloudflare Workers",
    },
    {
      title: "Audio Stitched Without ffmpeg",
      description: "Gemini returns 24 kHz PCM. Mork joins the clips in memory and writes one WAV header, right inside the Worker.",
      label: "Technical choice",
      detail: "In-memory WAV stitching",
    },
    {
      title: "Fix a Line, Not the Take",
      description: "A wrong tone is fixed by regenerating one line, and students replay the finished lesson from a link at home.",
      label: "Workflow impact",
      detail: "The classroom",
    },
  ],
} as const satisfies { title: string; slides: readonly CarouselSlide[] };

export const ARCHITECTURE = {
  title: "How a Dialogue Becomes Audio",
  description: "The browser only talks to Mork. Auth, data, both AI providers and audio storage sit behind one Cloudflare Worker.",
  sourceHref: `${SITE.repoUrl}/blob/main/docs/mork-architecture.excalidraw`,
} as const;

export const FAQ = {
  title: "Common Questions",
  items: [
    {
      question: "Does Mork work from Myanmar?",
      answer:
        "Yes. The teacher's browser only talks to Mork. Every Gemini call runs on a Cloudflare Worker pinned to a Singapore region, so the request never starts from a country where the Gemini API is unavailable.",
    },
    {
      question: "Which languages are supported?",
      answer:
        "Any language Gemini TTS supports, which is over 130 on the Flash model, detected automatically from the script. Thai and Burmese need the Flash model because Flash-Lite does not cover them.",
    },
    {
      question: "How does voice replication work?",
      answer:
        "You record a short sample of your own voice in the browser and, with your explicit consent, use it as one of the two speakers. The sample stays in your account and you can delete it at any time.",
    },
    {
      question: "How is the audio stitched without ffmpeg?",
      answer:
        "Gemini returns 24 kHz, 16 bit mono PCM. Mork strips each clip's WAV header, joins the raw samples with a short silence between lines, and writes one new 44 byte header.",
    },
    {
      question: "Why this stack?",
      answer:
        "Next.js on Cloudflare Workers keeps the app and its API in one deploy close to Southeast Asia. Neon is serverless Postgres, Prisma keeps queries typed, Better Auth keeps sessions in the same database, and R2 serves audio without egress fees.",
    },
  ],
  helpText: "Still have questions? The whole project is open source.",
  helpCta: { label: "Read the Source", href: SITE.repoUrl },
} as const satisfies { title: string; items: readonly FaqItem[]; helpText: string; helpCta: NavLink & { label: string } };

export const FINAL_CTA = {
  title: "Ready to stop recording both voices?",
  description: "Paste your next dialogue, pick two voices, and send your class one link.",
  cta: { label: "Try Live Demo", href: SITE.demoPath },
} as const;

export const MENU = {
  groups: [
    {
      id: "product",
      title: "Product",
      links: [
        { label: "Studio", href: SITE.studioPath },
        { label: "Live Demo", href: SITE.demoPath, badge: "New" },
        { label: "Library", href: "/dashboard" },
      ],
    },
    {
      id: "project",
      title: "Project",
      links: [
        { label: "How it Works", href: "#how-it-works" },
        { label: "Case Study", href: "#case-study" },
        { label: "Architecture", href: "#architecture" },
        { label: "FAQ", href: "#faq" },
      ],
    },
  ],
  contact: { title: "Source", label: "naked-vivi/mork", href: SITE.repoUrl },
  secondary: { label: "Sign In", href: "/login" },
  primary: { label: "Try It", href: SITE.demoPath },
} as const satisfies {
  groups: readonly MenuGroup[];
  contact: { title: string; label: string; href: string };
  secondary: NavLink & { label: string };
  primary: NavLink & { label: string };
};

export const FOOTER = {
  statement:
    "Mork turns written dialogues into two-voice lesson audio, so teachers can spend their evenings writing lessons instead of recording them.",
  cta: { label: "Open Studio", href: SITE.studioPath },
  groups: [
    {
      title: "Product",
      links: [
        { label: "Studio", href: SITE.studioPath },
        { label: "Live Demo", href: SITE.demoPath },
        { label: "Library", href: "/dashboard" },
        { label: "Sign In", href: "/login" },
      ],
    },
    {
      title: "Project",
      links: [
        { label: "Case Study", href: "#case-study" },
        { label: "Architecture", href: "#architecture" },
        { label: "FAQ", href: "#faq" },
        { label: "GitHub", href: SITE.repoUrl },
      ],
    },
  ],
  headline: ["Two Voices", "One Lesson"],
  owner: "mork",
  place: "Bangkok, Thailand",
  notes: ["Non-commercial community tool", "Open source on GitHub", "Made for language teachers"],
  sourceLabel: "github.com/naked-vivi/mork",
} as const satisfies {
  statement: string;
  cta: NavLink & { label: string };
  groups: readonly FooterLinkGroup[];
  headline: readonly string[];
  owner: string;
  place: string;
  notes: readonly string[];
  sourceLabel: string;
};
