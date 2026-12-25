import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";
import { CLAUDE_EFFORT, CLAUDE_FALLBACK_BETA, CLAUDE_MAX_RETRIES, CLAUDE_MAX_TOKENS, CLAUDE_MODEL, CLAUDE_TIMEOUT_MS, DRAFT_ERRORS } from "@/app/_constants/drafting";
import { getClaudeEnv } from "@/app/_server/env";

type ClaudeRequest<T extends z.ZodType> = {
  readonly schema: T;
  readonly system: string;
  readonly prompt: string;
};

const failure = (code: AppErrorCode, message: string) => ({ ok: false, error: { code, message } }) as const;

const createClient = () => new Anthropic({ apiKey: getClaudeEnv().ANTHROPIC_API_KEY, timeout: CLAUDE_TIMEOUT_MS, maxRetries: CLAUDE_MAX_RETRIES });

const errorResult = (error: unknown) => {
  if (error instanceof Anthropic.RateLimitError || error instanceof Anthropic.InternalServerError) return failure("UPSTREAM_ERROR", DRAFT_ERRORS.busy);
  if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
    console.error("Claude rejected the API key", error.status);
    return failure("CONFIG_MISSING", DRAFT_ERRORS.failed);
  }
  if (error instanceof Anthropic.APIError) {
    console.error("Claude request failed", error.status, error.message);
    return failure("UPSTREAM_ERROR", DRAFT_ERRORS.failed);
  }
  console.error("Claude reply could not be read", error instanceof Error ? error.message : error);
  return failure("UPSTREAM_ERROR", DRAFT_ERRORS.incomplete);
};

export const askClaudeForJson = async <T extends z.ZodType>({ schema, system, prompt }: ClaudeRequest<T>): Promise<Result<z.infer<T>>> => {
  try {
    const response = await createClient().beta.messages.parse({
      model: CLAUDE_MODEL,
      max_tokens: CLAUDE_MAX_TOKENS,
      betas: [CLAUDE_FALLBACK_BETA],
      fallbacks: "default",
      system,
      messages: [{ role: "user", content: prompt }],
      output_config: { effort: CLAUDE_EFFORT, format: betaZodOutputFormat(schema) },
    });
    if (response.stop_reason === "refusal") return failure("BAD_INPUT", DRAFT_ERRORS.refused);
    if (response.stop_reason !== "end_turn" || response.parsed_output === null || response.parsed_output === undefined) {
      console.error("Claude stopped early", response.stop_reason);
      return failure("UPSTREAM_ERROR", DRAFT_ERRORS.incomplete);
    }
    return { ok: true, data: response.parsed_output as z.infer<T> };
  } catch (error) {
    return errorResult(error);
  }
};
