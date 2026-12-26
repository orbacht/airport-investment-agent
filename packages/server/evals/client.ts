/** Starts the real app on a free port and sends it questions, for the eval programs. */
import { readFile } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { AirportData } from '../src/airports.ts';
import { BUSY, createApp } from '../src/app.ts';
import { readConfig } from '../src/config.ts';
import { createLiveStatus, parseFaaStatus } from '../src/liveStatus.ts';
import { createModel } from '../src/model.ts';
import type { Reply, ToolCall } from './checks.ts';

/** The model has a limit on tokens per minute, so a full run has to wait at times. */
const WAIT_MS = 20_000;
const WAITS = 15;

export async function startApp() {
  const config = readConfig(process.env);
  const data = await AirportData.open(config.SNAPSHOT_PATH);
  const tokens = { input: 0, output: 0 };
  // A saved FAA response, so that the answers can be checked and no run depends on today's weather.
  const sample = await readFile(path.join(import.meta.dirname, '..', 'test', 'fixtures', 'faa-status-2026-12-26.xml'), 'utf8');
  const sampleTime = Date.parse(parseFaaStatus(sample).updateTime);
  const app = createApp({
    liveStatus: createLiveStatus({ fetch: async () => new Response(sample), now: () => sampleTime }),
    model: createModel(config),
    data,
    webRoot: config.WEB_ROOT,
    log: (e) => {
      tokens.input += Number(e.inputTokens ?? 0);
      tokens.output += Number(e.outputTokens ?? 0);
      if (e.event !== 'chat') console.error(JSON.stringify(e));
    },
  });
  await new Promise<void>((resolve) => app.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${(app.address() as AddressInfo).port}/api/chat`;

  /** Asks, and waits when the model is over its limit. Each client name counts as a separate user. */
  async function ask(messages: unknown[], client: string): Promise<Reply> {
    let reply = await send(messages, client);
    for (let i = 0; i < WAITS && reply.error?.includes(BUSY); i++) {
      await new Promise((resolve) => setTimeout(resolve, WAIT_MS));
      reply = await send(messages, client);
    }
    return reply;
  }

  async function send(messages: unknown[], client: string): Promise<Reply> {
    const start = Date.now();
    const response = await fetch(url, { method: 'POST', headers: { 'x-forwarded-for': client }, body: JSON.stringify({ messages }) });
    const body = await response.text();
    if (!response.ok) return { text: '', calls: [], unverified: [], error: body, ms: Date.now() - start };
    const events = body
      .split('\n')
      .filter((l) => l.startsWith('data: {'))
      .map((l) => JSON.parse(l.slice('data: '.length)) as Record<string, never>);
    const calls = new Map<string, ToolCall>();
    let text = '';
    let error: string | null = null;
    let unverified: string[] = [];
    for (const e of events as Record<string, unknown>[]) {
      if (e.type === 'text-start' && text) text += '\n\n';
      if (e.type === 'text-delta') text += String(e.delta);
      if (e.type === 'tool-input-available') calls.set(String(e.toolCallId), { name: String(e.toolName), input: e.input as ToolCall['input'], output: undefined });
      if (e.type === 'tool-output-available') {
        const call = calls.get(String(e.toolCallId));
        if (call) call.output = e.output as ToolCall['output'];
      }
      if (e.type === 'error') error = String(e.errorText);
      if (e.type === 'data-check') unverified = (e.data as { unverifiedNumbers: string[] }).unverifiedNumbers;
    }
    return { text, calls: [...calls.values()], unverified, error, ms: Date.now() - start };
  }

  async function close(): Promise<void> {
    await new Promise((resolve) => app.close(resolve));
    data.close();
  }

  return { config, data, tokens, ask, close };
}

export function message(role: 'user' | 'assistant', text: string) {
  return { role, parts: [{ type: 'text', text }] };
}
