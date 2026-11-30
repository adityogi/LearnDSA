import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getRequestListener } from '@hono/node-server';
import app from '../server.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const publicDir = join(root, 'public');
const pages = new Set([
  'index.html', 'course.html', 'dsa.html', 'python.html', 'lesson.html',
  'practice.html', 'mock.html', 'progress.html', 'resources.html', 'account.html', 'playground.html'
]);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8'
};

const host = '127.0.0.1';
const port = Number(process.env.PORT || 8766);
const apiListener = getRequestListener(app.fetch, { hostname: host });

async function staticFile(req, res, path) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }
  let name = decodeURIComponent(path).replace(/^\//, '') || 'index.html';
  if (name.endsWith('/')) name += 'index.html';
  if (name.includes('..') || name.startsWith('.') || (name.endsWith('.html') && !pages.has(name))) {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error: 'Not found.' }));
    return;
  }
  const file = resolve(publicDir, name);
  if (!file.startsWith(publicDir + sep)) {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error: 'Not found.' }));
    return;
  }
  try {
    const contents = await readFile(file);
    res.writeHead(200, {
      'Content-Type': mime[extname(file)] || 'application/octet-stream',
      'Content-Length': contents.length,
      'Cache-Control': 'no-cache'
    });
    if (req.method === 'HEAD') res.end();
    else res.end(contents);
  } catch {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error: 'Not found.' }));
  }
}

http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${host}:${port}`);
    if (urlObj.pathname.startsWith('/api/')) {
      await apiListener(req, res);
    } else {
      await staticFile(req, res, urlObj.pathname);
    }
  } catch (error) {
    if (!res.headersSent) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ error: error.message || 'Request failed.' }));
    }
  }
}).listen(port, host, () => console.log(`DSA Lab local server: http://${host}:${port}/`));
