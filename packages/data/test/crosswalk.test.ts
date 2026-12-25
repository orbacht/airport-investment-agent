import { describe, expect, it } from 'vitest';
import { matchAirports } from '../src/crosswalk.ts';

const none = new Map<number, string>();

describe('matchAirports', () => {
  it('links an IATA code to a different FAA code', () => {
    expect(matchAirports([{ id: 1, code: 'AZA', state: 'AZ' }], [{ lid: 'IWA', iata: 'AZA', state: 'AZ' }], none))
      .toEqual([{ id: 1, lid: 'IWA', method: 'iata' }]);
  });

  it('rejects an FAA code that belongs to an airport in another state', () => {
    const faa = [
      { lid: 'RCE', iata: null, state: 'OK' },
      { lid: 'WA09', iata: 'RCE', state: 'WA' },
    ];
    expect(matchAirports([{ id: 1, code: 'RCE', state: 'WA' }], faa, none)).toEqual([{ id: 1, lid: 'WA09', method: 'iata' }]);
    expect(matchAirports([{ id: 1, code: 'RCE', state: 'TX' }], faa, none)).toEqual([]);
  });

  it('prefers the IATA route when both codes exist in the same state', () => {
    const faa = [
      { lid: 'KKI', iata: null, state: 'AK' },
      { lid: 'Z13', iata: 'KKI', state: 'AK' },
    ];
    expect(matchAirports([{ id: 1, code: 'KKI', state: 'AK' }], faa, none)[0]?.lid).toBe('Z13');
  });

  it('never links one FAA airport to two BTS airports', () => {
    const faa = [
      { lid: '7AK', iata: 'KQA', state: 'AK' },
      { lid: 'KQA', iata: null, state: 'AK' },
    ];
    const bts = [
      { id: 1, code: 'KQA', state: 'AK' },
      { id: 2, code: '7AK', state: 'AK' },
    ];
    expect(matchAirports(bts, faa, none)).toEqual([
      { id: 1, lid: 'KQA', method: 'faa_code' },
      { id: 2, lid: '7AK', method: 'faa_code' },
    ]);
  });

  it('uses the documented manual match first', () => {
    expect(matchAirports([{ id: 9, code: 'JRV', state: 'PR' }], [{ lid: 'RVR', iata: 'NRR', state: 'PR' }], new Map([[9, 'RVR']])))
      .toEqual([{ id: 9, lid: 'RVR', method: 'manual' }]);
  });

  it('drops a rejected pair and gives the FAA code to the next airport', () => {
    const faa = [{ lid: 'A63', iata: 'TWA', state: 'AK' }];
    const bts = [
      { id: 1, code: 'A63', state: 'AK' },
      { id: 2, code: 'TWA', state: 'AK' },
    ];
    expect(matchAirports(bts, faa, none).map((m) => m.id)).toEqual([1]);
    expect(matchAirports(bts, faa, none, new Set(['1:A63']))).toEqual([{ id: 2, lid: 'A63', method: 'iata' }]);
  });
});
