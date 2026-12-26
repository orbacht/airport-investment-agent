import { expect, it } from 'vitest';
import { parseGrants } from '../src/terminalGrants.ts';

const PAGE = `FY2026 Airport Terminal Program Selections
May 18, 2026
Page 1 of 12
State
City
(Associated)
Airport LocID Project Description
Selection
Amount
AK Anchorage Ted Stevens Anchorage
International Airport
ANC This award funds two passenger boarding bridges and associated
ground power units.
$3,022,400
AR Fayetteville/
Rogers
Northwest Arkansas
National Airport (XNA)
XNA Funding will support the terminal. $13,000,000
CA San Luis Obispo SLO County Airport SBP This award funds a baggage system.
$2,255,000
`;

it('reads each row of a list with its own code, text and amount', () => {
  expect(parseGrants(PAGE, 2026)).toEqual([
    { year: 2026, state: 'AK', faaCode: 'ANC', amount: 3022400, description: 'This award funds two passenger boarding bridges and associated ground power units.' },
    { year: 2026, state: 'AR', faaCode: 'XNA', amount: 13000000, description: 'Funding will support the terminal.' },
    { year: 2026, state: 'CA', faaCode: 'SBP', amount: 2255000, description: 'This award funds a baggage system.' },
  ]);
});

it('fails on a row it cannot read, and on text without an amount', () => {
  expect(() => parseGrants('some text\n$1,000', 2026)).toThrow('cannot read the row');
  expect(() => parseGrants(PAGE + 'AZ Yuma YUM This award', 2026)).toThrow('after the last amount');
});
