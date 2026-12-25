import { describe, expect, it } from 'vitest';
import { heard, listenError, spokenParts } from '../src/voice.ts';

describe('heard', () => {
  it('adds speech after typed text', () => {
    expect(heard('Compare ', [[{ transcript: 'Boston' }], [{ transcript: ' and Denver' }]], 100)).toBe('Compare Boston and Denver');
  });
  it('respects the message limit', () => {
    expect(heard('', [[{ transcript: 'abcdef' }]], 3)).toBe('abc');
  });
});

describe('spokenParts', () => {
  it('splits by paragraph and sentence, but not inside numbers or initials', () => {
    expect(spokenParts('Flights were 81.5% full. T. F. Green is smaller.\n\nConfidence is high.', [])).toEqual([
      'Flights were 81.5% full.',
      'T. F. Green is smaller.',
      'Confidence is high.',
    ]);
  });
  it('says first which numbers are not confirmed', () => {
    expect(spokenParts('It has 40 gates.', ['40'])).toEqual(['Warning. Not confirmed by our data: 40.', 'It has 40 gates.']);
  });
});

it('explains a blocked microphone and stays quiet when the user cancels', () => {
  expect(listenError('not-allowed')).toContain('blocked');
  expect(listenError('aborted')).toBeNull();
  expect(listenError('network')).toContain('type your question');
});
