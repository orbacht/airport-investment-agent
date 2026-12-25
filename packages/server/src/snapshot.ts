import { DuckDBInstance } from '@duckdb/node-api';

export interface SnapshotInfo {
  routesThrough: string;
  airports: number;
}

/** Opens the snapshot read-only and reads what it covers. */
export async function readSnapshotInfo(file: string): Promise<SnapshotInfo> {
  const db = await (await DuckDBInstance.create(file, { access_mode: 'READ_ONLY' })).connect();
  try {
    const result = await db.runAndReadAll(`SELECT
      (SELECT period_end FROM sources WHERE name LIKE 'BTS T-100 Segment%') AS through,
      (SELECT count(*)::INTEGER FROM airports WHERE tier IN (1, 2)) AS airports`);
    const [through, airports] = result.getRows()[0] ?? [];
    return { routesThrough: String(through), airports: Number(airports) };
  } finally {
    db.closeSync();
  }
}
