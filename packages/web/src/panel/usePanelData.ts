import { useEffect, useState } from 'react';
import type { PanelData } from './model.ts';

export interface PanelState {
  data: PanelData | undefined;
  failed: boolean;
}

/** Loads the airport list once. The side panel and the guide both use it. */
export function usePanelData(ready: boolean, code: string, onBadCode: () => void): PanelState {
  const [data, setData] = useState<PanelData>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!ready) return;
    setFailed(false);
    const stop = new AbortController();
    fetch('/api/airports', { headers: code ? { 'x-access-code': code } : {}, signal: stop.signal })
      .then((r) => {
        if (r.status === 401) onBadCode();
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<PanelData>;
      })
      .then(setData, () => {
        if (!stop.signal.aborted) setFailed(true);
      });
    return () => stop.abort();
  }, [ready, code, onBadCode]);
  return { data, failed };
}
