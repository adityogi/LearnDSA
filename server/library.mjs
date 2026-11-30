import { readFile } from 'node:fs/promises';

let _bundle = null;

async function loadBundle() {
  if (!_bundle) {
    const raw = await readFile(new URL('./library-data.json', import.meta.url), 'utf8');
    _bundle = JSON.parse(raw);
  }
  return _bundle;
}

async function loadFsModule() {
  if (process.env.VERCEL) return null;
  try {
    const moduleName = './library-' + 'fs.mjs';
    return await import(moduleName);
  } catch {
    return null;
  }
}

export async function libraryCatalog() {
  const fsMod = await loadFsModule();
  if (fsMod) {
    try {
      return await fsMod.libraryCatalogFs();
    } catch {}
  }
  const bundle = await loadBundle();
  return bundle.catalog;
}

export async function libraryFile(id) {
  if (typeof id !== 'string' || id.length > 150) return null;
  const fsMod = await loadFsModule();
  if (fsMod) {
    try {
      return await fsMod.libraryFileFs(id);
    } catch {}
  }
  const bundle = await loadBundle();
  return bundle.files[id] || null;
}
