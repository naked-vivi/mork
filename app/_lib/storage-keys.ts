import { SEGMENT_EXTENSION, SEGMENTS_FOLDER, STORAGE_PREFIX } from "@/app/_constants/storage";

export const lessonKeyPrefix = (userId: string, lessonId: string) => `${STORAGE_PREFIX.lessons}/${userId}/${lessonId}/`;

export const lessonAudioKey = (userId: string, lessonId: string, jobId: string) =>
  `${lessonKeyPrefix(userId, lessonId)}${jobId}.wav`;

export const lessonSegmentPrefix = (userId: string, lessonId: string) => `${lessonKeyPrefix(userId, lessonId)}${SEGMENTS_FOLDER}/`;

export const lessonSegmentKey = (userId: string, lessonId: string, fingerprint: string) =>
  `${lessonSegmentPrefix(userId, lessonId)}${fingerprint}.${SEGMENT_EXTENSION}`;

export const demoAudioKey = (slug: string) => `${STORAGE_PREFIX.demo}/${slug}.wav`;

export const voiceSampleKey = (userId: string, voiceId: string, extension: string) =>
  `${STORAGE_PREFIX.voices}/${userId}/${voiceId}.${extension}`;

export const publicObjectUrl = (baseUrl: string, key: string) => `${baseUrl.replace(/\/+$/, "")}/${key}`;
