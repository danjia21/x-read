import {readFile, writeFile} from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const [bridge, overlay] = await Promise.all([
  read('../userscripts/bridge.js'),
  read('../chrome-extension/overlay.js'),
]);
const endOfMetadata = bridge.indexOf('// ==/UserScript==') + '// ==/UserScript=='.length;
const metadata = bridge.slice(0, endOfMetadata);
const source = bridge.slice(endOfMetadata).trimStart();
await writeFile(new URL('../dist/x-read.user.js', import.meta.url),
  `${metadata}\n\n(() => {\n${overlay}\n${source}})();\n`);
