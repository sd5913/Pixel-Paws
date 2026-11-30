import { readdir, readFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function verifyPackagedAudio(source, packaged) {
  const expected = [];
  async function walk(directory, prefix = '') {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = prefix + entry.name;
      if (entry.isDirectory()) await walk(join(directory, entry.name), path + '/');
      else if (entry.isFile() && /\.(mp3|wav|ogg|m4a)$/i.test(entry.name)) expected.push(path);
    }
  }
  await walk(source);
  const catalog = JSON.parse(await readFile(join(packaged, 'catalog.json'), 'utf8'));
  if (!expected.length || !Array.isArray(catalog) || JSON.stringify([...catalog].sort()) !== JSON.stringify(expected.sort())) {
    throw new Error('Packaged audio catalog does not match source audio.');
  }
  for (const path of expected) {
    const [original, copy] = await Promise.all([readFile(join(source, path)), readFile(join(packaged, path))]);
    if (!original.length || !original.equals(copy)) throw new Error(`Missing or changed packaged audio: ${path}`);
  }
  return expected.length;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const count = await verifyPackagedAudio(resolve('src/assets/audio'), resolve(process.argv[2] ?? 'ios/App/App/public/assets/audio'));
  console.log(`Verified ${count} packaged audio files against source.`);
}
