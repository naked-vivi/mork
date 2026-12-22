import { SITE } from "@/app/_constants/site";

const UPDATED = "22 December 2026";
const CONTACT = `${SITE.repoUrl}/issues`;

export const PRIVACY_POLICY: LegalDocumentContent = {
  title: "Privacy Policy",
  updated: UPDATED,
  intro: "Mork is a non-commercial tool for language teachers. This page explains, in plain words, what it stores and why.",
  sections: [
    {
      heading: "What Mork stores",
      paragraphs: [
        "Your name, email and a hashed password, or the basic profile your Google or Facebook account shares when you sign in with it.",
        "The dialogues you write, your lesson settings, the audio Mork generates for them, and any voice sample you choose to record and save.",
      ],
    },
    {
      heading: "Who processes it",
      paragraphs: [
        "Script text is sent to Google Gemini to create speech and to Anthropic Claude when you ask for drafting, translation or romanization help.",
        "Your account and lessons live in a Neon Postgres database, audio files live in Cloudflare R2, and the app runs on Cloudflare Workers.",
      ],
    },
    {
      heading: "Public lessons",
      paragraphs: ["A lesson you share gets a public link. Anyone with that link can open the script and play its audio."],
    },
    {
      heading: "Voice samples",
      paragraphs: [
        "Mork only records your voice after you confirm it is your own voice and agree to its use. A saved sample is used only to generate audio for your lessons, and you can delete it at any time.",
      ],
    },
    {
      heading: "What Mork does not do",
      paragraphs: ["No ads, no tracking for marketing, no selling or sharing of your data, and no newsletters."],
    },
    {
      heading: "Deleting your data",
      paragraphs: [
        "Deleting a lesson removes its script and every audio file generated for it. To delete your whole account, open an issue on GitHub and it will be removed.",
      ],
    },
  ],
  contactLabel: "Questions? Open an issue on GitHub",
  contactHref: CONTACT,
};

export const TERMS_OF_SERVICE: LegalDocumentContent = {
  title: "Terms of Service",
  updated: UPDATED,
  intro: "Mork is offered free of charge as a community tool and an engineering case study. By creating an account you agree to these terms.",
  sections: [
    {
      heading: "Using Mork",
      paragraphs: [
        "Use Mork to create teaching material. Each account has a daily generation limit so the shared quota lasts for everyone, and the limit may change.",
      ],
    },
    {
      heading: "Your content",
      paragraphs: [
        "You keep the rights to the dialogues you write and the audio made from them. You are responsible for what you create and share.",
        "Only record or upload a voice that is your own, or one you have clear permission to use. Do not use Mork to impersonate anyone.",
      ],
    },
    {
      heading: "Generated audio",
      paragraphs: ["Audio is produced by AI voices. Check pronunciation and tones before you teach with it, and regenerate any line that sounds wrong."],
    },
    {
      heading: "No warranty",
      paragraphs: [
        "Mork is provided as is, without warranties of any kind. It may change, pause or shut down, so keep your own copy of anything important.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: ["These terms may be updated. The date at the top of this page shows the latest version."],
    },
  ],
  contactLabel: "Questions? Open an issue on GitHub",
  contactHref: CONTACT,
};
