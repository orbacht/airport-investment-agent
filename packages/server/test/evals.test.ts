import { describe, expect, it } from 'vitest';
import { avoids, before, called, GENERAL, gives, type Reply, says } from '../evals/checks.ts';

const reply = (over: Partial<Reply> = {}): Reply => ({ text: 'LAX had 35.9 million passengers.', calls: [], unverified: [], error: null, ms: 1, ...over });

describe('eval checks', () => {
  it('compares figures with the rounding shown', () => {
    expect(gives('passengers', 35_895_351).test(reply())).toBe(true);
    expect(gives('passengers', 34_895_351).test(reply())).toBe(false);
    expect(gives('share', 41.0).test(reply({ text: 'It is 41% of flights.' }))).toBe(true);
    expect(gives('share', 41.0).test(reply({ text: 'It is 42% of flights.' }))).toBe(false);
  });

  it('counts a tool call only when it worked and had the right input', () => {
    const check = called('flight_distances', (i) => i.code === 'ANC');
    const call = (code: string, ok: boolean) => reply({ calls: [{ name: 'flight_distances', input: { code }, output: { ok } }] });
    expect(check.test(call('ANC', true))).toBe(true);
    expect(check.test(call('ANC', false))).toBe(false);
    expect(check.test(call('SFO', true))).toBe(false);
  });

  it('checks wording and order', () => {
    expect(says('x', /million/).test(reply())).toBe(true);
    expect(avoids('x', /million/).test(reply())).toBe(false);
    expect(before('x', /LAX/, /\d/).test(reply())).toBe(true);
    expect(before('x', /passengers/, /\d/).test(reply())).toBe(false);
  });

  it('fails an empty, long, formatted or unconfirmed answer', () => {
    const failed = (r: Reply) => GENERAL.filter((c) => !c.test(r)).length;
    expect(failed(reply())).toBe(0);
    expect(failed(reply({ text: '', error: 'stopped' }))).toBe(1);
    expect(failed(reply({ text: 'word '.repeat(151) }))).toBe(1);
    expect(failed(reply({ text: '**LAX** is first.' }))).toBe(1);
    expect(failed(reply({ unverified: ['35.9'] }))).toBe(1);
  });
});
