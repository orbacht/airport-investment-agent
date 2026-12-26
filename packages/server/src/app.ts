import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import path from 'node:path';
import { createGzip, gzipSync } from 'node:zlib';
import {
  APICallError, createUIMessageStream, isStepCount, type LanguageModel, type ModelMessage, pipeUIMessageStreamToResponse, RetryError, streamText, toUIMessageStream,
} from 'ai';
import { z } from 'zod';
import { LIMITS } from './config.ts';
import { codeMatches, RateLimiter } from './limits.ts';
import type { AirportData } from './airports.ts';
import { unverifiedNumbers } from './numbers.ts';
import { INSTRUCTIONS } from './prompt.ts';
import { ReportStore } from './reports.ts';
import { createTools } from './tools.ts';
import type { LiveStatusSource } from './liveStatus.ts';

export interface AppOptions {
  model: LanguageModel;
  data: AirportData;
  webRoot: string;
  accessCode?: string | undefined;
  reports?: ReportStore;
  /** Replaced by saved samples in tests and evals. */
  liveStatus?: LiveStatusSource;
  log?: (entry: Record<string, unknown>) => void;
}

class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Only user and assistant text is accepted, so a client cannot inject instructions. */
const ChatRequest = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        parts: z.array(z.looseObject({ type: z.string(), text: z.string().optional() })),
      }),
    )
    .min(1)
    .max(LIMITS.messages),
});

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

export const BUSY = 'Too many questions at once. Please wait a minute and try again.';

const COMPRESSED = new Set(['.html', '.js', '.css', '.svg', '.json']);

const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

export function createApp(options: AppOptions): Server {
  const log = options.log ?? ((entry) => console.log(JSON.stringify(entry)));
  const reports = options.reports ?? new ReportStore();
  const tools = createTools(options.data, reports, options.liveStatus);
  const perClient = new RateLimiter(LIMITS.perClientPerMinute, 60_000);
  const perDay = new RateLimiter(LIMITS.chatsPerDay, 24 * 60 * 60_000);

  const panel = gzipSync(JSON.stringify(options.data.panel()));

  function authorize(req: IncomingMessage): void {
    if (!perClient.allow(clientIp(req))) throw new HttpError(429, 'Too many messages. Please wait a minute.');
    if (options.accessCode && !codeMatches(header(req, 'x-access-code'), options.accessCode)) {
      throw new HttpError(401, 'The access code is missing or wrong.');
    }
  }

  async function chat(req: IncomingMessage, res: ServerResponse): Promise<void> {
    authorize(req);
    const messages = toModelMessages(await readJson(req));
    if (!perDay.allow('all')) throw new HttpError(429, 'The daily message limit is reached. Please try again tomorrow.');

    const started = Date.now();
    const closed = new AbortController();
    res.on('close', () => closed.abort());
    const userText = messages.flatMap((m) => (m.role === 'user' ? [String(m.content)] : [])).join('\n');
    const stream = createUIMessageStream({
      execute: async ({ writer }) => {
        let failed = false;
        const result = streamText({
          model: options.model,
          instructions: INSTRUCTIONS,
          messages,
          tools,
          stopWhen: isStepCount(LIMITS.steps),
          // The last step must be an answer, and so must any step after too many tool calls.
          prepareStep: ({ stepNumber, steps }) =>
            stepNumber >= LIMITS.steps - 1 || steps.flatMap((s) => s.toolCalls).length >= LIMITS.toolCalls
              ? { toolChoice: 'none' as const }
              : {},
          maxOutputTokens: LIMITS.outputTokens,
          maxRetries: 1,
          abortSignal: AbortSignal.any([closed.signal, AbortSignal.timeout(LIMITS.answerMs)]),
          // Ask the service not to keep the conversation.
          providerOptions: { azure: { store: false } },
          onError: ({ error }) => {
            failed = true;
            log({ event: 'chat_error', ms: Date.now() - started, error: describe(error) });
          },
        });
        writer.merge(
          toUIMessageStream({
            stream: result.stream,
            sendReasoning: false,
            sendFinish: false,
            onError: streamError,
          }),
        );
        const done = await Promise.all([result.steps, result.totalUsage, result.finishReason]).catch((error: unknown) => {
          // The stream has already sent this error. A second, vaguer one would replace it in the browser.
          if (failed) return null;
          throw error;
        });
        if (!done) return;
        const [steps, usage, finishReason] = done;
        const answer = steps.map((s) => s.text).join('\n');
        const unverified = unverifiedNumbers(answer, steps.flatMap((s) => s.toolResults.map((t) => t.output)), userText);
        writer.write({ type: 'data-check', data: { unverifiedNumbers: unverified } });
        if (!answer.trim() && !failed) {
          // Rare: the model calls tools and then ends without a word. Say so, instead of leaving the user with silence.
          // After an error the stream has already told the user what to do.
          log({ event: 'empty_answer', finishReason });
          writer.write({ type: 'error', errorText: streamError(new Error('empty answer')) });
        }
        writer.write({ type: 'finish' });
        log({
          event: 'chat',
          ms: Date.now() - started,
          finishReason,
          tools: steps.flatMap((s) => s.toolCalls.map((c) => c.toolName)),
          unverifiedNumbers: unverified.length,
          inputTokens: usage.inputTokens,
          outputTokens: usage.outputTokens,
        });
      },
      onError: streamError,
    });
    await pipeUIMessageStreamToResponse({ response: res, headers: SECURITY_HEADERS, stream });
  }

  async function route(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (url.pathname === '/api/health') {
      return sendJson(res, 200, { status: 'ok', accessCodeRequired: Boolean(options.accessCode), snapshot: options.data.info });
    }
    if (url.pathname === '/api/chat') {
      if (req.method !== 'POST') throw new HttpError(405, 'Use POST.');
      return chat(req, res);
    }
    if (url.pathname === '/api/airports') {
      if (req.method !== 'GET') throw new HttpError(405, 'Use GET.');
      authorize(req);
      res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': 'application/json', 'Content-Encoding': 'gzip', 'Cache-Control': 'no-store' });
      return void res.end(panel);
    }
    if (url.pathname.startsWith('/api/reports/')) {
      if (req.method !== 'GET') throw new HttpError(405, 'Use GET.');
      authorize(req);
      const report = reports.get(url.pathname.slice('/api/reports/'.length));
      if (!report) throw new HttpError(404, 'This file is no longer available. Files are kept for 10 minutes.');
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${report.name}"`,
        'Content-Length': report.file.length,
        'Cache-Control': 'no-store',
      });
      return void res.end(report.file);
    }
    if (url.pathname.startsWith('/api/')) throw new HttpError(404, 'Not found.');
    if (req.method !== 'GET' && req.method !== 'HEAD') throw new HttpError(405, 'Use GET.');
    return sendFile(res, options.webRoot, url.pathname);
  }

  return createServer((req, res) => {
    route(req, res).catch((error: unknown) => {
      const known = error instanceof HttpError;
      if (!known) log({ event: 'server_error', error: describe(error) });
      if (res.headersSent) return res.destroy();
      sendJson(res, known ? error.status : 500, { error: known ? error.message : 'Something went wrong.' });
    });
  });
}

function toModelMessages(body: unknown): ModelMessage[] {
  const parsed = ChatRequest.safeParse(body);
  if (!parsed.success) throw new HttpError(400, 'The message format is not valid, or the conversation is too long.');
  const messages = parsed.data.messages
    .map(({ role, parts }) => ({
      role,
      content: parts.flatMap((p) => (p.type === 'text' && p.text ? [p.text] : [])).join('\n').trim(),
    }))
    .filter((m) => m.content);
  const last = messages.at(-1);
  if (last?.role !== 'user') throw new HttpError(400, 'The last message must come from the user.');
  if (messages.some((m) => m.role === 'user' && m.content.length > LIMITS.messageChars)) {
    throw new HttpError(400, `Please keep each message under ${LIMITS.messageChars} characters.`);
  }
  return messages;
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req as AsyncIterable<Buffer>) {
    size += chunk.length;
    if (size > LIMITS.bodyBytes) throw new HttpError(413, 'The conversation is too long. Please start a new one.');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'The request is not valid JSON.');
  }
}

async function sendFile(res: ServerResponse, root: string, pathname: string): Promise<void> {
  let relative: string;
  try {
    relative = decodeURIComponent(pathname);
  } catch {
    throw new HttpError(400, 'Bad path.');
  }
  const file = path.resolve(root, `.${relative === '/' ? '/index.html' : relative}`);
  if (!file.startsWith(path.resolve(root) + path.sep)) throw new HttpError(404, 'Not found.');
  const info = await stat(file).catch(() => undefined);
  if (!info?.isFile()) throw new HttpError(404, 'Not found.');
  const gzip = COMPRESSED.has(path.extname(file)) && /\bgzip\b/.test(header(res.req, 'accept-encoding') ?? '');
  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    ...(gzip ? { 'Content-Encoding': 'gzip' } : { 'Content-Length': info.size }),
    Vary: 'Accept-Encoding',
    // Vite puts a content hash in every name under /assets.
    'Cache-Control': relative.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  if (res.req.method === 'HEAD') return void res.end();
  const content = createReadStream(file).on('error', () => res.destroy());
  if (gzip) content.pipe(createGzip()).pipe(res);
  else content.pipe(res);
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

const header = (req: IncomingMessage, name: string): string | undefined => {
  const value = req.headers[name];
  return Array.isArray(value) ? value[0] : value;
};

/** The ingress adds the caller's address last. Earlier entries can be forged by the caller. */
function clientIp(req: IncomingMessage): string {
  return header(req, 'x-forwarded-for')?.split(',').at(-1)?.trim() || req.socket.remoteAddress || 'unknown';
}

/** Tells the user what to do, in the same shape as other server errors. The model has a limit on tokens per minute. */
function streamError(error: unknown): string {
  const cause = RetryError.isInstance(error) ? error.lastError : error;
  // An error in the middle of a stream has no status code, so the message is checked too.
  const busy = (APICallError.isInstance(cause) && cause.statusCode === 429) || /rate limit/i.test(describe(error));
  return JSON.stringify({ error: busy ? BUSY : 'The model could not answer. Please try again.' });
}

/** Error text without request bodies or headers, which could hold user text or tokens. */
function describe(error: unknown): string {
  if (!(error instanceof Error)) return 'unknown error';
  const status = 'statusCode' in error ? ` (HTTP ${String(error.statusCode)})` : '';
  return `${error.name}${status}: ${error.message}`.slice(0, 500);
}
