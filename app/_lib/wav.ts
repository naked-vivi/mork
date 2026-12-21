import { AUDIO_FORMAT, WAV_HEADER_BYTES } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";

type PcmFormat = {
  readonly sampleRate: number;
  readonly channels: number;
  readonly bitsPerSample: number;
};

const RIFF = "RIFF";
const DATA = "data";
const CHUNK_HEADER_BYTES = 8;
const FIRST_CHUNK_OFFSET = 12;

const blockAlignOf = (format: PcmFormat) => format.channels * (format.bitsPerSample / 8);

const readAscii = (bytes: Uint8Array, offset: number, length: number) =>
  String.fromCharCode(...bytes.subarray(offset, offset + length));

const writeAscii = (view: DataView, offset: number, text: string) =>
  [...text].forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)));

export const concatBytes = (parts: readonly Uint8Array[]): Uint8Array => {
  const total = parts.reduce((sum, part) => sum + part.byteLength, 0);
  const output = new Uint8Array(total);
  parts.reduce((offset, part) => {
    output.set(part, offset);
    return offset + part.byteLength;
  }, 0);
  return output;
};

export const createWavHeader = (dataLength: number, format: PcmFormat = AUDIO_FORMAT): Uint8Array => {
  const view = new DataView(new ArrayBuffer(WAV_HEADER_BYTES));
  const blockAlign = blockAlignOf(format);
  writeAscii(view, 0, RIFF);
  view.setUint32(4, WAV_HEADER_BYTES - CHUNK_HEADER_BYTES + dataLength, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, format.channels, true);
  view.setUint32(24, format.sampleRate, true);
  view.setUint32(28, format.sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, format.bitsPerSample, true);
  writeAscii(view, 36, DATA);
  view.setUint32(40, dataLength, true);
  return new Uint8Array(view.buffer);
};

const findDataChunk = (bytes: Uint8Array, offset: number): Uint8Array | undefined => {
  if (offset + CHUNK_HEADER_BYTES > bytes.byteLength) return undefined;
  const size = new DataView(bytes.buffer, bytes.byteOffset + offset + 4, 4).getUint32(0, true);
  const start = offset + CHUNK_HEADER_BYTES;
  if (readAscii(bytes, offset, 4) === DATA) return bytes.subarray(start, Math.min(start + size, bytes.byteLength));
  return findDataChunk(bytes, start + size + (size % 2));
};

export const extractPcm = (bytes: Uint8Array): Uint8Array =>
  bytes.byteLength >= FIRST_CHUNK_OFFSET && readAscii(bytes, 0, 4) === RIFF
    ? (findDataChunk(bytes, FIRST_CHUNK_OFFSET) ?? new Uint8Array(0))
    : bytes;

export const createSilence = (durationMs: number, format: PcmFormat = AUDIO_FORMAT): Uint8Array =>
  new Uint8Array(Math.round((format.sampleRate * durationMs) / MS_PER_SECOND) * blockAlignOf(format));

export const stitchWav = (segments: readonly Uint8Array[], pauseMs: number, format: PcmFormat = AUDIO_FORMAT): Uint8Array => {
  const gap = createSilence(pauseMs, format);
  const pcm = concatBytes(segments.map(extractPcm).flatMap((segment, index) => (index === 0 ? [segment] : [gap, segment])));
  return concatBytes([createWavHeader(pcm.byteLength, format), pcm]);
};

export const pcmDurationSeconds = (byteLength: number, format: PcmFormat = AUDIO_FORMAT): number =>
  byteLength / (format.sampleRate * blockAlignOf(format));
