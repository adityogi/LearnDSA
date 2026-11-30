import { readFile } from 'node:fs/promises';
import { Hono } from 'hono';
import { registerRoutes } from './server/routes.mjs';

const app = new Hono();
const indexHtmlUrl = new URL('./public/index.html', import.meta.url);
let cachedIndexHtml = null;

app.get('/', async c => {
  if (!cachedIndexHtml) {
    cachedIndexHtml = await readFile(indexHtmlUrl, 'utf8');
  }
  return c.html(cachedIndexHtml);
});

registerRoutes(app);

export default app;
