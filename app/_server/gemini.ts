import "server-only";
import { GoogleGenAI } from "@google/genai";
import { AUDIO_FORMAT, GEMINI_API_VERSION, TTS_OUTPUT_MIME_TYPE, TTS_REQUEST_TIMEOUT_MS, TTS_RETRY } from "@/app/_constants/generation";
import { extractPcm } from "@/app/_lib/wav";
import { getGeminiEnv } from "@/app/_server/env";

const RATE_LIMITED = 429;

const createClient = () => new GoogleGenAI({ apiKey: getGeminiEnv().GEMINI_API_KEY, httpOptions: { apiVersion: GEMINI_API_VERSION } });

const statusOf = (error: unknown): number | undefined =>
  typeof error === "object" && error !== null && "status" in error && typeof error.status === "number" ? error.status : undefined;

const isRetryable = (error: unknown): boolean => {
  const status = statusOf(error);
  return status === undefined || (TTS_RETRY.retryableStatuses as readonly number[]).includes(status);
};

const backoffMs = (attempt: number): number => TTS_RETRY.baseDelayMs * 2 ** attempt * (0.5 + Math.random() / 2);

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const decodeBase64 = (data: string): Uint8Array => {
  const buffer = Buffer.from(data, "base64");
  return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
};

const requestSpeech = async (client: GoogleGenAI, speech: SpeechRequest): Promise<Uint8Array> => {
  const interaction = await client.interactions.create(
    {
      model: speech.model,
      input: [{ type: "user_input", content: [{ type: "text", text: speech.text, annotations: [{ type: "speech_metadata", style: speech.style }] }] }],
      response_format: { type: "audio", mime_type: TTS_OUTPUT_MIME_TYPE, sample_rate: AUDIO_FORMAT.sampleRate },
      generation_config: { speech_config: [{ voice: speech.voice, language: speech.language }] },
      store: false,
    },
    { timeout: TTS_REQUEST_TIMEOUT_MS, maxRetries: 0 },
  );
  const audio = interaction.output_audio;
  if (!audio?.data) throw new Error("Gemini returned no audio.");
  if (audio.sample_rate && audio.sample_rate !== AUDIO_FORMAT.sampleRate) throw new Error(`Unexpected sample rate ${audio.sample_rate}.`);
  return extractPcm(decodeBase64(audio.data));
};

const attemptSpeech = async (client: GoogleGenAI, speech: SpeechRequest, attempt: number): Promise<Uint8Array> => {
  try {
    return await requestSpeech(client, speech);
  } catch (error) {
    if (attempt + 1 >= TTS_RETRY.attempts || !isRetryable(error)) throw error;
    await wait(backoffMs(attempt));
    return attemptSpeech(client, speech, attempt + 1);
  }
};

export const synthesizeSpeech = async (speech: SpeechRequest): Promise<Result<Uint8Array>> => {
  const client = createClient();
  try {
    const pcm = await attemptSpeech(client, speech, 0);
    return pcm.byteLength > 0 ? { ok: true, data: pcm } : { ok: false, error: { code: "UPSTREAM_ERROR", message: "Gemini returned empty audio." } };
  } catch (error) {
    const status = statusOf(error);
    console.error("Gemini speech failed", status, error instanceof Error ? error.message : error);
    return { ok: false, error: { code: status === RATE_LIMITED ? "QUOTA_EXCEEDED" : "UPSTREAM_ERROR", message: "Gemini could not voice this line." } };
  }
};
