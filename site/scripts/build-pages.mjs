import {glob, readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {entryPattern, parseEntry} from '../src/content.js';
import {notesEntry} from '../src/library-notes.js';

const root = resolve(import.meta.dirname, '../..');
const dist = resolve(root, 'site/dist');
const entries = [];
for await (const path of glob('reading-journal/entries/*/*.md', {cwd: root})) {
  if (!entryPattern.test(path)) throw new Error(`Unexpected entry path: ${path}`);
  const entry = notesEntry(parseEntry(path, await readFile(resolve(root, path), 'utf8')));
  if (!entry.notes.length) throw new Error(`No notes in ${path}`);
  entries.push(entry);
}
if (!entries.length) throw new Error('Refusing to publish an empty library');
entries.sort((a, b) => a.path.localeCompare(b.path));
await writeFile(resolve(dist, 'library.json'), JSON.stringify({entries, checkedAt: Date.now()}));
// Keep the existing reader URL for both the static site and the Node server.
await writeFile(resolve(dist, '_redirects'), '/api/library /library.json 200\n');
console.log(`Built static library with ${entries.length} entries.`);
