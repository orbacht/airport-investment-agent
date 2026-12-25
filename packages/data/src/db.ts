import { type DuckDBConnection, DuckDBInstance } from '@duckdb/node-api';

export async function connect(file = ':memory:'): Promise<DuckDBConnection> {
  return (await DuckDBInstance.create(file)).connect();
}

export async function rows<T>(db: DuckDBConnection, sql: string): Promise<T[]> {
  return (await db.runAndReadAll(sql)).getRowObjectsJson() as T[];
}

/** Quotes a value for SQL. Only used with local paths and values from this build. */
export function lit(value: string | number | null): string {
  if (value === null) return 'NULL';
  return typeof value === 'number' ? String(value) : `'${value.replaceAll("'", "''")}'`;
}
