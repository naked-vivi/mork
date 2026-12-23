import { TbBook, TbClipboardText, TbFilePencil, TbGauge, TbLanguage, TbLink, TbMessages, TbMicrophone, TbShare, TbWaveSine } from "react-icons/tb";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";
import { SITE } from "@/app/_constants/site";

export const HERO = {
  title: "One\u00a0Teacher A\u00a0Full\u00a0Cast",
  subtitle: [
    { text: "Paste a script", chip: "rounded" },
    { text: "&" },
    { text: "hear every voice", chip: "pill" },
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
  { label: "Many Voices", art: { type: "icon", icon: TbMessages } },
  { label: "Voice Replication", art: { type: "icon", icon: TbMicrophone } },
  { label: "Script Drafting", art: { type: "icon", icon: TbFilePencil } },
  { label: "Romanization", art: { type: "glyph", text: "sà-wàt-dii", lang: "en" } },
  { label: "Translation", art: { type: "icon", icon: TbLanguage } },
  { label: "Vocabulary Notes", art: { type: "icon", icon: TbBook } },
  { label: "Speed Control", art: { type: "icon", icon: TbGauge } },
  { label: "24 kHz Audio", art: { type: "waveform" } },
  { label: "Shareable Lessons", art: { type: "icon", icon: TbLink } },
];

export const STEPS = {
  title: "Get Started",
  items: [
    {
      icon: TbClipboardText,
      title: "Paste the dialogue",
      description: "Write it line by line or paste it as Name: text. Claude can draft one from a topic and level.",
    },
    {
      icon: TbWaveSine,
      title: "Give everyone a voice",
      description: "Add as many speakers as the scene needs, pick one of 30 Gemini voices for each, and describe how they should sound.",
    },
    {
      icon: TbShare,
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
      title: "Every speaker, one file",
      description: "Whether it is two speakers or a cast of eight, each gets a distinct voice, and the conversation arrives as a single 24 kHz WAV.",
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
    { value: SCRIPT_LIMITS.maxSpeakers, suffix: "", label: "Speakers per Dialogue" },
    { value: 20, suffix: "/day", label: "Free Generations" },
  ],
} as const satisfies { title: string; items: readonly StatItem[] };

export const CASE_STUDY = {
  title: "From Problem to Product",
  slides: [
    {
      title: "Every Dialogue Recorded by Hand",
      description: "A Thai teacher voiced every speaker of every dialogue herself and recorded again whenever a tone slipped.",
      label: "The problem",
      detail: "A classroom in Myanmar",
    },
    {
      title: "Voice Tools Were Out of Reach",
      description: "The AI voice tools that read Thai well are blocked in Myanmar, so she could not use them on her own.",
      label: "The catch",
      detail: "Blocked in her country",
    },
    {
      title: "Mork Makes the Voices for Her",
      description: "She only opens the Mork website. The voices are made outside Myanmar, with no VPN and nothing to install.",
      label: "The fix",
      detail: "Works from Myanmar",
    },
    {
      title: "Paste a Script, Hear Every Voice",
      description: "She pastes the dialogue, picks a voice for each speaker, and gets the whole conversation as one audio file.",
      label: "The workflow",
      detail: "Every voice, one file",
    },
    {
      title: "Fix a Line, Not the Whole Take",
      description: "When a tone comes out wrong, she makes that one line again and the rest of the dialogue stays as it is.",
      label: "The detail",
      detail: "Line by line edits",
    },
    {
      title: "One Link for the Whole Class",
      description: "Every lesson gets its own page, so students replay the dialogue at home with the script right beside it.",
      label: "The result",
      detail: "Students replay at home",
    },
  ],
} as const satisfies { title: string; slides: readonly CarouselSlide[] };

export const TESTIMONIALS = {
  title: "What Teachers Say",
  description: "Real words from the teachers and students who use Mork in their classes.",
  maxShown: 9,
  maxRating: 5,
  ratingPrefix: "Rated",
  ratingSuffix: "out of",
  dotLabel: "Show testimonial",
  empty: {
    message: "Mork is brand new, so this space is saved for the first teachers who use it in class. Their own words will appear here.",
    name: "mork",
    role: "Open for the first teachers",
  },
} as const;

export const FAQ = {
  title: "Common Questions",
  items: [
    {
      question: "Can I use Mork in Myanmar?",
      answer:
        "Yes. You only visit the Mork website, and the voices are made on Mork's side, outside Myanmar. You do not need a VPN or a Google account.",
    },
    {
      question: "Which languages can I teach with it?",
      answer:
        "More than 130, including Thai and Burmese. Pick the language when you write the dialogue, and every speaker will read it aloud in that language.",
    },
    {
      question: "Do my students need an account?",
      answer:
        "No. Every lesson gets its own link. Students open it on a phone or computer to play the audio and read along with the script, romanization and translation.",
    },
    {
      question: "What if one line sounds wrong?",
      answer:
        "Make just that line again. The rest of the dialogue stays as it is, so you never have to redo the whole conversation.",
    },
    {
      question: "Can I use my own voice?",
      answer:
        "Yes. Record a short sample in your browser and use it for any speaker in a dialogue. Your recording stays in your account, and you can delete it at any time.",
    },
    {
      question: "Is Mork free?",
      answer:
        "Yes. Mork is a non-commercial project made for language teachers. To keep it fair for everyone, each account can create audio up to 20 times a day.",
    },
  ],
  helpText: "Still have questions? The whole project is open source.",
  helpCta: { label: "Read the Source", href: SITE.repoUrl },
} as const satisfies { title: string; items: readonly FaqItem[]; helpText: string; helpCta: NavLink & { label: string } };

export const FINAL_CTA = {
  title: "Ready to stop recording every voice?",
  description: "Paste your next dialogue, give every speaker a voice, and send your class one link.",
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
    "Mork turns written dialogues into lesson audio with a voice for every speaker, so teachers can spend their evenings writing lessons instead of recording them.",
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
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "GitHub", href: SITE.repoUrl },
      ],
    },
  ],
  headline: ["One Teacher", "A Full Cast"],
  owner: "mork",
  rights: "All rights reserved.",
  place: "Bangkok, Thailand",
  notes: ["Non-commercial community tool", "Open source on GitHub", "Made for language teachers"],
  sourceLabel: "github.com/naked-vivi/mork",
} as const satisfies {
  statement: string;
  cta: NavLink & { label: string };
  groups: readonly FooterLinkGroup[];
  headline: readonly string[];
  owner: string;
  rights: string;
  place: string;
  notes: readonly string[];
  sourceLabel: string;
};
