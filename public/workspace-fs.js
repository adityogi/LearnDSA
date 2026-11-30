const DB_NAME = 'dsa-lab-workspace';
const STORE_NAME = 'handles';
const KEY_NAME = 'solutionsDir';

export function supportsFolderWatch() {
  return typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';
}

function openHandleDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable.'));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open handle store.'));
  });
}

export async function loadSavedDirHandle() {
  try {
    const db = await openHandleDb();
    return await new Promise(resolve => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(KEY_NAME);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveDirHandle(handle) {
  try {
    const db = await openHandleDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const req = tx.objectStore(STORE_NAME).put(handle, KEY_NAME);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {}
}

export async function clearSavedDirHandle() {
  try {
    const db = await openHandleDb();
    await new Promise(resolve => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(KEY_NAME);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

export async function pickSolutionsDirectory() {
  const handle = await window.showDirectoryPicker({ id: 'dsa-lab-solutions', mode: 'readwrite' });
  await saveDirHandle(handle);
  return handle;
}

export async function checkDirPermission(handle, request = false) {
  if (!handle) return 'missing';
  const opts = { mode: 'readwrite' };
  let state = await handle.queryPermission(opts);
  if (state !== 'granted' && request) {
    state = await handle.requestPermission(opts);
  }
  return state; // 'granted' | 'prompt' | 'denied'
}

export async function readSolutionFile(dirHandle, filename) {
  try {
    const fileHandle = await dirHandle.getFileHandle(filename);
    const file = await fileHandle.getFile();
    const text = await file.text();
    return { exists: true, text, lastModified: file.lastModified };
  } catch {
    return { exists: false, text: '', lastModified: 0 };
  }
}

export async function writeSolutionFile(dirHandle, filename, content) {
  const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(content);
  await writable.close();
}

export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

export function starterContentFor(problem) {
  const sampleIn = (problem.input || 'None').replace(/\r?\n/g, ' | ');
  const sampleOut = (problem.output || '').replace(/\r?\n/g, ' | ');
  return `// Problem: ${problem.title} (Lesson ${problem.lesson})\n// dsalab-problem: ${problem.id}\n// Sample Input: ${sampleIn}\n// Expected Output: ${sampleOut}\n\n${problem.starter}\n`;
}
