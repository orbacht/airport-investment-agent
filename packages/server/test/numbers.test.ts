import { describe, expect, it } from 'vitest';
import { unverifiedNumbers } from '../src/numbers.ts';

const results = [{ passengers: 26_533_417, growth: -4.8, load: 81.5, period: '2025-10 to 2026-09', airports: [{ rank: 11 }, { rank: 20 }] }];
const check = (answer: string, user = '') => unverifiedNumbers(answer, results, user);

describe('unverifiedNumbers', () => {
  it.each([
    'SFO had 26,533,417 departing passengers.',
    'SFO had about 26.5 million passengers, or 27 million rounded.',
    'Traffic fell 4.8%, and flights were 82% full.',
    'Data covers October 2025 to September 2026.',
    'It ranks 11th. The list has 2 airports.',
    'About 26,500,000 passengers.',
    'For all 4, the limit is inferred. These 3 need a visit.',
    'Source: BTS T-100.\n1. First point\n2. Second point',
  ])('accepts exact and rounded figures: %s', (answer) => {
    expect(check(answer)).toEqual([]);
  });

  it.each([
    ['SFO had 28.1 million passengers.', ['28.1 million']],
    ['Flights were 83% full and 81.9% on weekends.', ['83', '81.9']],
    ['The top 7% earn more.', ['7']],
    ['It has 7 runways.', ['7']],
    ['Expect a return of $450 million.', ['450 million']],
    ['About 30,000,000 passengers.', ['30,000,000']],
  ])('flags invented figures: %s', (answer, expected) => {
    expect(check(answer)).toEqual(expected);
  });

  it('accepts a number the user gave, but not one from nowhere', () => {
    expect(check('Your cutoff of 4,200 miles is unusual.', 'use 4200 miles')).toEqual([]);
    expect(check('Your cutoff of 4,200 miles is unusual.')).toEqual(['4,200']);
  });
});

it('accepts the length of the period, which every tool result holds', () => {
  expect(unverifiedNumbers('Passengers grew in the latest 12 months.', [{ ok: true, monthsInPeriod: 12 }], '')).toEqual([]);
});
