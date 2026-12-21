import "server-only";
import { DeleteObjectsCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { AUDIO_CONTENT_TYPE, R2_DELETE_BATCH_SIZE } from "@/app/_constants/storage";
import { publicObjectUrl } from "@/app/_lib/storage-keys";
import { getStorageEnv } from "@/app/_server/env";

const createClient = () => {
  const env = getStorageEnv();
  return {
    bucket: env.R2_BUCKET,
    publicBaseUrl: env.R2_PUBLIC_BASE_URL,
    s3: new S3Client({
      region: "auto",
      endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
      requestChecksumCalculation: "WHEN_REQUIRED",
      responseChecksumValidation: "WHEN_REQUIRED",
    }),
  };
};

const chunk = <T,>(items: readonly T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) => items.slice(index * size, index * size + size));

export const uploadAudio = async (key: string, body: Uint8Array): Promise<Result<{ key: string; url: string }>> => {
  const { s3, bucket, publicBaseUrl } = createClient();
  try {
    await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: AUDIO_CONTENT_TYPE }));
    return { ok: true, data: { key, url: publicObjectUrl(publicBaseUrl, key) } };
  } catch {
    return { ok: false, error: { code: "UPSTREAM_ERROR", message: "Could not save the audio file. Try again." } };
  }
};

export const audioUrlFor = (key: string): string => publicObjectUrl(getStorageEnv().R2_PUBLIC_BASE_URL, key);

export const deleteObjects = async (keys: readonly string[]): Promise<Result<{ deleted: number }>> => {
  if (keys.length === 0) return { ok: true, data: { deleted: 0 } };
  const { s3, bucket } = createClient();
  try {
    await Promise.all(
      chunk(keys, R2_DELETE_BATCH_SIZE).map((batch) =>
        s3.send(new DeleteObjectsCommand({ Bucket: bucket, Delete: { Objects: batch.map((Key) => ({ Key })), Quiet: true } })),
      ),
    );
    return { ok: true, data: { deleted: keys.length } };
  } catch {
    return { ok: false, error: { code: "UPSTREAM_ERROR", message: "Could not remove stored audio." } };
  }
};

export const listKeysWithPrefix = async (prefix: string): Promise<readonly string[]> => {
  const { s3, bucket } = createClient();
  const response = await s3.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix }));
  return (response.Contents ?? []).flatMap((object) => (object.Key ? [object.Key] : []));
};
