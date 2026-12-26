import type { Bottleneck } from './diagnose.ts';
import type { Component } from './score.ts';
import type { Confidence } from './types.ts';

/** Plain explanations of the method. The page, the Excel report and the agent all use this one text. */

export const PART_INFO: Record<Component, { label: string; question: string; measure: string }> = {
  growth: {
    label: 'Growth',
    question: 'Is traffic growing?',
    measure: 'Departing passengers against the year before and against 2019.',
  },
  loadFactor: {
    label: 'Load factor',
    question: 'Are flights full?',
    measure: 'Share of seats filled on departing flights.',
  },
  congestion: {
    label: 'Congestion',
    question: 'Is the airport under strain?',
    measure: 'Departures 15 or more minutes late, and average taxi-out time.',
  },
  scale: {
    label: 'Scale',
    question: 'How many people would benefit?',
    measure: 'Departing passengers over 12 months.',
  },
};

export const LIMIT_INFO: Record<Bottleneck, { label: string; advice: string }> = {
  terminal: {
    label: 'Terminal (inferred)',
    advice: 'The best case for a terminal project. Confirm it with a study of the terminal, because no source shows how full a terminal is.',
  },
  runway: { label: 'Runway or airspace', advice: 'A new terminal alone would add few flights.' },
  regulation: { label: 'Regulation', advice: 'A legal limit applies. Construction alone will not add passengers.' },
  demand: { label: 'Weak demand', advice: 'Traffic is down or flights are not full. The data does not support building more now.' },
  unclear: { label: 'No clear limit', advice: 'The data does not point to one limit. Look closer before you decide.' },
};

export const READING_STEPS: readonly { title: string; text: string }[] = [
  {
    title: 'Read the score as a position',
    text: 'The score is a weighted average of four parts, each from 0 to 100. Each part is a position among primary US airports: 80 means higher than about 80% of them, and 50 is the middle. It is not a grade or a percentage of profit.',
  },
  {
    title: 'Check what limits growth',
    text: 'A high score shows pressure, not the solution. A new terminal helps only when the terminal is the likely limit, so a lower-ranked airport can be the better project.',
  },
  {
    title: 'Check how firm the rank is',
    text: 'The rank range shows how far an airport moves when the weights change. A narrow range is a firm rank. With a wide range, do not read much into the exact place.',
  },
  {
    title: 'Check the confidence',
    text: 'Data confidence says how complete the figures are. Confidence in the limit says how strong the evidence for it is. They can differ. Busy or quiet gates can raise or lower the confidence in a terminal limit, where a published gate count confirms the map.',
  },
];

export const CONFIDENCE_INFO: Record<Confidence, string> = {
  high: 'The main figures are available.',
  medium: 'One weakness, such as a small airport or incomplete airline reports.',
  low: 'Important data is missing, or there are several weaknesses. Treat the score as a hint.',
};

export const NOT_COVERED =
  'The score measures opportunity, not profit. There is no data on costs, revenue or terminal space. Gate counts are approximate and never change the score. The weights are judgment calls, and you can change them.';
