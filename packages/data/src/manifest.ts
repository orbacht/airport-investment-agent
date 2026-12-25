import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { paths } from './config.ts';

export interface ManifestEntry {
  url: string;
  bytes: number;
  sha256: string;
  retrievedAt: string;
}
export type Manifest = Record<string, ManifestEntry>;

const manifestPath = path.join(paths.raw, 'manifest.json');
const key = (file: string) => path.relative(paths.raw, file).split(path.sep).join('/');

let loaded: Promise<Manifest> | undefined;
let writing: Promise<void> = Promise.resolve();

export function readManifest(): Promise<Manifest> {
  loaded ??= readFile(manifestPath, 'utf8').then(
    (text) => JSON.parse(text) as Manifest,
    () => ({}),
  );
  return loaded;
}

/** Records where a raw file came from, when, and its checksum. */
export async function record(file: string, url: string): Promise<void> {
  const hash = createHash('sha256');
  await pipeline(createReadStream(file), hash);
  const info = await stat(file);
  const manifest = await readManifest();
  manifest[key(file)] = {
    url,
    bytes: info.size,
    sha256: hash.digest('hex'),
    retrievedAt: info.mtime.toISOString(),
  };
  writing = writing.then(() => writeFile(manifestPath, JSON.stringify(manifest, null, 2)));
  await writing;
}

export async function entryFor(file: string): Promise<ManifestEntry | undefined> {
  return (await readManifest())[key(file)];
}
