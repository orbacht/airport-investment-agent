import path from 'node:path';
import { z } from 'zod';

const root = path.resolve(import.meta.dirname, '..', '..', '..');
const optional = z.string().trim().transform((v) => v || undefined).optional();

const Env = z
  .object({
    NODE_ENV: z.string().default('development'),
    PORT: z.coerce.number().int().default(8080),
    AZURE_OPENAI_RESOURCE: z.string().min(1),
    MODEL_DEPLOYMENT: z.string().min(1),
    /** Only for running locally with a key. In Azure the managed identity is used. */
    AZURE_OPENAI_API_KEY: optional,
    /** Tells the Azure SDK which managed identity to use. */
    AZURE_CLIENT_ID: optional,
    /** Empty means that anyone with the link can use the app. */
    ACCESS_CODE: optional,
    SNAPSHOT_PATH: z.string().default(path.join(root, 'data', 'snapshot.duckdb')),
    WEB_ROOT: z.string().default(path.join(root, 'packages', 'web', 'dist')),
  })
  .refine((e) => e.NODE_ENV !== 'production' || !e.ACCESS_CODE || e.ACCESS_CODE.length >= 12, {
    message: 'ACCESS_CODE needs at least 12 characters in production. Leave it empty to open the app to everyone',
  });

export type Config = z.infer<typeof Env>;

export function readConfig(env: NodeJS.ProcessEnv): Config {
  const parsed = Env.safeParse(env);
  if (!parsed.success) throw new Error(`Invalid settings:\n${z.prettifyError(parsed.error)}`);
  return parsed.data;
}

export const LIMITS = {
  bodyBytes: 200_000,
  messages: 40,
  messageChars: 2_000,
  outputTokens: 2_000,
  answerMs: 60_000,
  /** Model turns for one question, including the final answer. */
  steps: 6,
  /** After this many tool calls the model must answer. */
  toolCalls: 8,
  perClientPerMinute: 20,
  /** Caps total spending, because anyone with the link can send messages when no access code is set. */
  chatsPerDay: 300,
} as const;
