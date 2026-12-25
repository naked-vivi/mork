export const DEMO_LESSON_SLUG = "demo";

export const DEMO_LESSON: PublicLesson = {
  slug: DEMO_LESSON_SLUG,
  title: "ที่ร้านกาแฟ · At the coffee shop",
  language: "th",
  level: "Beginner",
  summary: "Ordering an iced coffee, asking for less sugar, and paying. Ploy works at the counter and Tawan is the customer.",
  audioUrl: null,
  durationSeconds: null,
  lineTimings: [],
  speakers: [
    { key: "A", name: "Ploy", voice: "Kore", style: "friendly barista, slow and clear" },
    { key: "B", name: "Tawan", voice: "Puck", style: "relaxed customer, slow and clear" },
  ],
  lines: [
    { id: "l1", speaker: "A", text: "สวัสดีค่ะ รับอะไรดีคะ", romanization: "sà-wàt-dii khâ, ráp à-rai dii khá", translation: "Hello, what would you like?" },
    { id: "l2", speaker: "B", text: "สวัสดีครับ ขอกาแฟเย็นหนึ่งแก้วครับ", romanization: "sà-wàt-dii khráp, khǒo kaa-fae yen nùeng kâew khráp", translation: "Hello, one iced coffee, please." },
    { id: "l3", speaker: "A", text: "หวานปกติไหมคะ", romanization: "wǎan bpòk-gà-tì mái khá", translation: "Regular sweetness?" },
    { id: "l4", speaker: "B", text: "หวานน้อยครับ", romanization: "wǎan nóoi khráp", translation: "Less sweet, please." },
    { id: "l5", speaker: "A", text: "ทานที่นี่หรือกลับบ้านคะ", romanization: "thaan thîi-nîi rǔe glàp bâan khá", translation: "For here or to go?" },
    { id: "l6", speaker: "B", text: "กลับบ้านครับ ทั้งหมดเท่าไหร่ครับ", romanization: "glàp bâan khráp, tháng-mòt thâo-rài khráp", translation: "To go. How much is it altogether?" },
    { id: "l7", speaker: "A", text: "หกสิบห้าบาทค่ะ", romanization: "hòk-sìp-hâa bàat khâ", translation: "Sixty-five baht." },
    { id: "l8", speaker: "B", text: "นี่ครับ ขอบคุณครับ", romanization: "nîi khráp, khàwp-khun khráp", translation: "Here you are. Thank you." },
    { id: "l9", speaker: "A", text: "ขอบคุณค่ะ รอสักครู่นะคะ", romanization: "khàwp-khun khâ, raw sàk-khrûu ná khá", translation: "Thank you. Please wait a moment." },
  ],
  vocabulary: [
    { term: "กาแฟเย็น", romanization: "kaa-fae yen", meaning: "iced coffee" },
    { term: "หวานน้อย", romanization: "wǎan nóoi", meaning: "less sweet" },
    { term: "ที่นี่", romanization: "thîi-nîi", meaning: "here" },
    { term: "กลับบ้าน", romanization: "glàp bâan", meaning: "to go (take home)" },
    { term: "ทั้งหมด", romanization: "tháng-mòt", meaning: "altogether" },
    { term: "เท่าไหร่", romanization: "thâo-rài", meaning: "how much" },
    { term: "รอสักครู่", romanization: "raw sàk-khrûu", meaning: "wait a moment" },
  ],
};
