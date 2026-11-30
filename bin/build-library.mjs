import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { libraryCatalogFs, libraryFileFs } from '../server/library-fs.mjs';

const outPath = resolve(fileURLToPath(new URL('../server/library-data.json', import.meta.url)));
const catalog = await libraryCatalogFs();
const files = {};

for (const section of [...catalog.stages, ...catalog.extras]) {
  for (const entry of section.files) {
    const item = await libraryFileFs(entry.id);
    if (item) files[entry.id] = item;
  }
}

await writeFile(outPath, JSON.stringify({ catalog, files }), 'utf8');
console.log(`Bundled ${Object.keys(files).length} Study Library files into server/library-data.json`);
