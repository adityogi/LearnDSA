import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { join, resolve, sep, basename } from 'node:path';
import { randomBytes, scryptSync, createHash, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { metric } from '@vercel/functions';
import { problems, problemById, publicProblem, solutionFileName } from './problems.mjs';
import { externalProblemById, externalStatuses, externalReviewDays } from '../public/dsa-path.js';
import { libraryCatalog, libraryFile } from './library.mjs';
import {
  isUsingPostgres,
  getUserBySessionHash,
  getUserByPushTokenHash,
  getUserByEmail,
  getUserProgressJson,
  createUser,
  insertSession,
  deleteSession,
  updateUserProgressJson,
  upsertPushToken,
  checkRateLimit,
  savePushEvent,
  getLatestPushEvent
} from './db.mjs';
import { compileAndRun, runPython, isSandboxMode } from './runner.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const solutionsDir = resolve(process.env.DSA_SOLUTIONS_DIR || join(root, 'solutions'));
const streamClients = new Map(); // userId -> Set<{ problemId, send }>

function isLocalWorkspaceEnabled() {
  return !process.env.VERCEL && process.env.DSA_LOCAL_WORKSPACE !== '0';
}

function cookieValue(c, key) {
  const header = c.req.header('cookie') || '';
  return header.split(';').map(x => x.trim()).find(x => x.startsWith(key + '='))?.slice(key.length + 1);
}

function isSecureRequest(c) {
  return Boolean(
    process.env.VERCEL ||
    c.req.header('x-forwarded-proto') === 'https' ||
    c.req.url.startsWith('https://')
  );
}

function clientIp(c) {
  return (
    c.req.header('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ||
    c.req.header('x-real-ip') ||
    'local'
  );
}

function isAllowedOrigin(c, originHeader) {
  let parsedOrigin;
  try {
    parsedOrigin = new URL(originHeader).origin;
  } catch {
    return false;
  }

  const allowed = new Set();
  if (process.env.PUBLIC_ORIGIN) {
    for (const entry of process.env.PUBLIC_ORIGIN.split(',')) {
      const trimmed = entry.trim();
      if (!trimmed) continue;
      try { allowed.add(new URL(trimmed).origin); } catch {}
    }
  }

  const hostHeader = c.req.header('x-forwarded-host') || c.req.header('host');
  const proto = c.req.header('x-forwarded-proto') || (c.req.url.startsWith('https://') ? 'https' : 'http');
  if (hostHeader) allowed.add(`${proto}://${hostHeader}`);
  if (process.env.VERCEL_URL) allowed.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.VERCEL_BRANCH_URL) allowed.add(`https://${process.env.VERCEL_BRANCH_URL}`);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) allowed.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  try { allowed.add(new URL(c.req.url).origin); } catch {}

  return allowed.has(parsedOrigin);
}

async function userFor(c) {
  const token = cookieValue(c, 'dsa_session');
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const hash = createHash('sha256').update(token).digest('hex');
  return getUserBySessionHash(hash, Date.now());
}

async function userByAuth(c) {
  const auth = c.req.header('authorization') || '';
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim();
    if (!/^dsa_[a-f0-9]{40}$/.test(token)) return null;
    const hash = createHash('sha256').update(token).digest('hex');
    return getUserByPushTokenHash(hash);
  }
  return userFor(c);
}

async function issueSession(c, userId) {
  const token = randomBytes(32).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  await insertSession({ tokenHash: hash, userId, expiresAt: Date.now() + 30 * 86400000 });
  const secure = isSecureRequest(c) ? '; Secure' : '';
  c.header('Set-Cookie', `dsa_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${secure}`);
}

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}

function passwordMatches(password, saved) {
  const [salt, hex] = saved.split(':');
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(hex, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function readJsonBody(c, maxLength = 40000) {
  const declared = Number(c.req.header('content-length') || 0);
  if (declared > maxLength) throw new Error('Request is too large.');
  const raw = await c.req.text();
  if (raw.length > maxLength) throw new Error('Request is too large.');
  try {
    return JSON.parse(raw || '{}');
  } catch {
    throw new Error('Invalid JSON.');
  }
}

function normalizeOutput(value) {
  return value.replace(/\r/g, '').trimEnd();
}

function sanitizeExternalPractice(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter(([id, entry]) => {
    if (!externalProblemById.has(id) || !entry || typeof entry !== 'object' || Array.isArray(entry)) return false;
    if (!externalStatuses.includes(entry.status) || !Number.isInteger(entry.reviewStep) || entry.reviewStep < 0 || entry.reviewStep > externalReviewDays.length) return false;
    if (entry.status === 'attempted') return entry.reviewStep === 0;
    if (entry.reviewStep === externalReviewDays.length) return entry.nextReviewAt == null;
    return typeof entry.nextReviewAt === 'string' && !Number.isNaN(Date.parse(entry.nextReviewAt)) && new Date(entry.nextReviewAt).toISOString() === entry.nextReviewAt;
  }).slice(0, externalProblemById.size).map(([id, entry]) => [id, {
    status: entry.status,
    note: typeof entry.note === 'string' ? entry.note.slice(0, 600) : '',
    reviewStep: entry.reviewStep,
    nextReviewAt: entry.status === 'attempted' || entry.reviewStep === externalReviewDays.length ? null : entry.nextReviewAt
  }]));
}

function sanitizeProgress(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  return {
    complete: Array.isArray(p.complete) ? [...new Set(p.complete.filter(n => Number.isInteger(n) && n >= 1 && n <= 36))].slice(0, 36) : [],
    pythonComplete: Array.isArray(p.pythonComplete) ? [...new Set(p.pythonComplete.filter(n => Number.isInteger(n) && n >= 1 && n <= 32))].slice(0, 32) : [],
    solved: Array.isArray(p.solved) ? [...new Set(p.solved.filter(id => problemById.has(id)))].slice(0, problems.length) : [],
    quizMisses: Object.fromEntries(Object.entries(p.quizMisses || {}).filter(([k, v]) => /^[a-z0-9 &-]{1,50}$/i.test(k) && Number.isInteger(v) && v >= 0 && v < 1000)),
    quizScores: Object.fromEntries(Object.entries(p.quizScores || {}).filter(([k, v]) => {
      if (!/^(?:[1-9]|[12][0-9]|3[0-6])$/.test(k)) return false;
      if (Number.isInteger(v) && v >= 0 && v <= 50) return true;
      return v && typeof v === 'object' && !Array.isArray(v) && Number.isInteger(v.score) && Number.isInteger(v.total) && v.score >= 0 && v.total >= 1 && v.total <= 50 && v.score <= v.total;
    }).map(([k, v]) => Number.isInteger(v) ? [k, v] : [k, { score: v.score, total: v.total }])),
    examMocks: Array.isArray(p.examMocks) ? p.examMocks.slice(-20).filter(x => x && Number.isInteger(x.score) && x.score >= 0 && x.score <= 12 && x.total === 12 && typeof x.date === 'string' && !Number.isNaN(Date.parse(x.date))).map(x => ({ score: x.score, total: 12, date: x.date })) : [],
    attempts: Object.fromEntries(Object.entries(p.attempts || {}).filter(([k, v]) => problemById.has(k) && Number.isInteger(v) && v >= 0 && v < 1000)),
    review: Array.isArray(p.review) ? [...new Set(p.review.filter(id => problemById.has(id)))].slice(0, problems.length) : [],
    reflections: Object.fromEntries(Object.entries(p.reflections || {}).filter(([id, note]) => problemById.has(id) && typeof note === 'string').slice(0, problems.length).map(([id, note]) => [id, note.slice(0, 600)])),
    externalPractice: sanitizeExternalPractice(p.externalPractice),
    timedSets: Array.isArray(p.timedSets) ? p.timedSets.slice(-30).filter(x => x && typeof x === 'object' && Number.isFinite(x.score) && Number.isFinite(x.duration)) : []
  };
}

async function loadUserProgress(userId) {
  const raw = await getUserProgressJson(userId);
  const parsed = JSON.parse(raw || '{}');
  return sanitizeProgress(parsed) || {
    complete: [], pythonComplete: [], solved: [], quizMisses: {}, quizScores: {},
    examMocks: [], attempts: {}, review: [], reflections: {}, externalPractice: {}, timedSets: []
  };
}

async function recordGradeResult(userId, problem, gradeResult) {
  const progress = await loadUserProgress(userId);
  progress.attempts[problem.id] = (progress.attempts[problem.id] || 0) + 1;
  const all = gradeResult.compiled && gradeResult.passed === gradeResult.total;
  if (all) {
    if (!progress.solved.includes(problem.id)) progress.solved.push(problem.id);
  } else {
    progress.quizMisses[problem.topic] = (progress.quizMisses[problem.topic] || 0) + 1;
  }
  const clean = sanitizeProgress(progress);
  await updateUserProgressJson(userId, JSON.stringify(clean));
  return clean;
}

function broadcastVerified(userId, problemId, payload) {
  const listeners = streamClients.get(userId);
  if (!listeners) return;
  for (const listener of listeners) {
    if (listener.problemId === problemId) listener.send('verified', payload);
  }
}

function solutionPathFor(problem) {
  const name = solutionFileName(problem);
  const abs = resolve(solutionsDir, name);
  if (!abs.startsWith(solutionsDir + sep)) throw new Error('Invalid solution path.');
  return { name, relativePath: `solutions/${name}`, absolutePath: abs };
}

function starterContentFor(problem) {
  const sampleIn = (problem.input || 'None').replace(/\r?\n/g, ' | ');
  const sampleOut = (problem.output || '').replace(/\r?\n/g, ' | ');
  return `// Problem: ${problem.title} (Lesson ${problem.lesson})\n// dsalab-problem: ${problem.id}\n// Sample Input: ${sampleIn}\n// Expected Output: ${sampleOut}\n\n${problem.starter}\n`;
}

function resolveProblem({ problemId, code, filename }) {
  if (problemId && problemById.has(problemId)) return problemById.get(problemId);
  const match = String(code || '').match(/\/\/\s*(?:dsalab-problem|problem)\s*:\s*([a-z0-9-]+)/i);
  if (match && problemById.has(match[1])) return problemById.get(match[1]);
  if (filename) {
    const base = basename(String(filename)).toLowerCase();
    const found = problems.find(p => solutionFileName(p).toLowerCase() === base || `${p.id}.cpp` === base);
    if (found) return found;
  }
  return null;
}

async function gradeProblem(problem, code, source = 'inline') {
  const startedAt = performance.now();
  const result = await compileAndRun(code, problem.tests.map(t => t.input));
  if (!result.compiled) {
    metric('grade.completed', 1, { outcome: 'compile_error', source });
    metric('grade.duration_ms', performance.now() - startedAt, { source });
    return { compiled: false, error: result.error };
  }
  const cases = result.results.map((r, i) => ({
    input: problem.tests[i].input,
    expected: problem.tests[i].expected,
    actual: r.stdout,
    passed: r.ok && normalizeOutput(r.stdout) === normalizeOutput(problem.tests[i].expected),
    error: r.timedOut ? 'Time limit exceeded' : r.tooMuch ? 'Too much output' : r.stderr || null
  }));
  const passed = cases.filter(c => c.passed).length;
  metric('grade.completed', 1, { outcome: passed === cases.length ? 'pass' : 'fail', source });
  metric('grade.duration_ms', performance.now() - startedAt, { source });
  return { compiled: true, passed, total: cases.length, cases };
}

export function registerRoutes(app) {
  app.use('/api/*', async (c, next) => {
    if (c.req.method === 'POST') {
      const origin = c.req.header('origin');
      if (origin && !isAllowedOrigin(c, origin)) {
        return c.json({ error: 'Invalid request origin.' }, 403);
      }
    }
    await next();
    if (!c.res.headers.has('Cache-Control')) {
      c.res.headers.set('Cache-Control', 'no-store');
    }
  });

  app.get('/api/me', async c => {
    const u = await userFor(c);
    return c.json({
      user: u ? { id: u.id, name: u.name, email: u.email } : null,
      capabilities: {
        localWorkspace: isLocalWorkspaceEnabled(),
        sandboxRunner: isSandboxMode(),
        postgres: isUsingPostgres()
      }
    });
  });

  app.get('/api/problems', c => c.json({ problems: problems.map(publicProblem) }));

  app.get('/api/library', async c => c.json(await libraryCatalog()));

  app.get('/api/library/file', async c => {
    const file = await libraryFile(c.req.query('id'));
    return file ? c.json(file) : c.json({ error: 'Library file not found.' }, 404);
  });

  app.get('/api/progress', async c => {
    const u = await userFor(c);
    return u ? c.json({ progress: JSON.parse(u.progress_json || '{}') }) : c.json({ error: 'Sign in to save your progress.' }, 401);
  });

  app.get('/api/push/latest', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    const problemId = c.req.query('problemId');
    if (!problemId || !problemById.has(problemId)) return c.json({ error: 'Problem not found.' }, 404);
    const sinceMs = Number(c.req.query('since') || 0);
    const event = await getLatestPushEvent({ userId: u.id, problemId, sinceMs: Number.isFinite(sinceMs) ? sinceMs : 0 });
    return c.json({ event });
  });

  app.get('/api/solutions/info', async c => {
    if (!isLocalWorkspaceEnabled()) {
      return c.json({ localOnly: true, error: 'Server-side workspace files are only available in local preview.' }, 501);
    }
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to access local solution files.' }, 401);
    const problem = problemById.get(c.req.query('problemId'));
    if (!problem) return c.json({ error: 'Problem not found.' }, 404);
    const info = solutionPathFor(problem);
    try {
      const code = await readFile(info.absolutePath, 'utf8');
      return c.json({ exists: true, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, code: code.slice(0, 12000) });
    } catch {
      return c.json({ exists: false, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, code: '' });
    }
  });

  app.get('/api/solutions/stream', async c => {
    if (!isLocalWorkspaceEnabled()) {
      return c.json({ localOnly: true, error: 'Server-side file watching is only available in local preview.' }, 501);
    }
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to watch local solution files.' }, 401);
    const problemId = c.req.query('problemId');
    const problem = problemById.get(problemId);
    if (!problem) return c.json({ error: 'Problem not found.' }, 404);

    const info = solutionPathFor(problem);
    const encoder = new TextEncoder();

    let cleanup = () => {};
    const stream = new ReadableStream({
      async start(controller) {
        let closed = false;
        const send = (event, data) => {
          if (closed) return;
          try {
            controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
          } catch {
            closed = true;
          }
        };

        const listener = { problemId, send };
        if (!streamClients.has(u.id)) streamClients.set(u.id, new Set());
        streamClients.get(u.id).add(listener);

        let lastHash = null;
        let lastExists = false;
        let verifying = false;
        let debounceTimer = null;
        let dirWatcher = null;

        async function readSnapshot() {
          try {
            const text = await readFile(info.absolutePath, 'utf8');
            const hash = createHash('sha256').update(text).digest('hex');
            return { exists: true, text, hash };
          } catch {
            return { exists: false, text: '', hash: null };
          }
        }

        const initial = await readSnapshot();
        lastExists = initial.exists;
        lastHash = initial.hash;
        send('status', { exists: initial.exists, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, watching: true });

        async function checkFileChange() {
          if (verifying || closed) return;
          const snap = await readSnapshot();
          if (snap.exists !== lastExists) {
            lastExists = snap.exists;
            send('status', { exists: snap.exists, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, watching: true });
          }
          if (!snap.exists || !snap.text.trim() || snap.hash === lastHash) return;
          lastHash = snap.hash;
          verifying = true;
          send('verifying', { filename: info.name, source: 'watch' });
          try {
            const graded = await gradeProblem(problem, snap.text, 'watch');
            const progress = await recordGradeResult(u.id, problem, graded);
            send('verified', { ...graded, code: snap.text, filename: info.name, source: 'watch', timestamp: new Date().toISOString(), progress });
          } catch (error) {
            send('verified', { compiled: false, error: error.message || 'Verification failed.', code: snap.text, filename: info.name, source: 'watch', timestamp: new Date().toISOString() });
          } finally {
            verifying = false;
          }
        }

        function scheduleCheck() {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(checkFileChange, 250);
        }

        async function ensureDirWatcher() {
          if (dirWatcher || closed) return;
          try {
            await stat(solutionsDir);
            dirWatcher = watch(solutionsDir, (_, changedName) => {
              if (!changedName || String(changedName) === info.name) scheduleCheck();
            });
            dirWatcher.on('error', () => { dirWatcher?.close(); dirWatcher = null; });
          } catch {}
        }

        await ensureDirWatcher();
        const pollTimer = setInterval(() => { ensureDirWatcher(); checkFileChange(); }, 900);
        const keepAlive = setInterval(() => {
          if (!closed) {
            try { controller.enqueue(encoder.encode(': ping\n\n')); } catch { closed = true; }
          }
        }, 25000);

        cleanup = () => {
          if (closed) return;
          closed = true;
          clearTimeout(debounceTimer);
          clearInterval(pollTimer);
          clearInterval(keepAlive);
          dirWatcher?.close();
          const set = streamClients.get(u.id);
          if (set) {
            set.delete(listener);
            if (set.size === 0) streamClients.delete(u.id);
          }
          try { controller.close(); } catch {}
        };

        c.req.raw.signal?.addEventListener('abort', cleanup);
      },
      cancel() {
        cleanup();
      }
    });

    return new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
      }
    });
  });

  app.post('/api/register', async c => {
    const data = await readJsonBody(c);
    const email = String(data.email || '').trim().toLowerCase();
    const name = String(data.name || '').trim();
    const password = String(data.password || '');
    if (!(await checkRateLimit('auth:' + clientIp(c), 12, 60000))) {
      metric('auth.register', 1, { outcome: 'rate_limited' });
      return c.json({ error: 'Too many attempts. Try again shortly.' }, 429);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || name.length < 2 || name.length > 60 || password.length < 10 || password.length > 200) {
      metric('auth.register', 1, { outcome: 'invalid' });
      return c.json({ error: 'Enter a name, valid email, and password of at least 10 characters.' }, 400);
    }
    const id = randomBytes(16).toString('hex');
    const created = await createUser({
      id,
      name,
      email,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    });
    if (!created) {
      metric('auth.register', 1, { outcome: 'duplicate' });
      return c.json({ error: 'An account with that email already exists.' }, 409);
    }
    await issueSession(c, id);
    metric('auth.register', 1, { outcome: 'success' });
    return c.json({ user: { id, name, email } }, 201);
  });

  app.post('/api/login', async c => {
    const data = await readJsonBody(c);
    const email = String(data.email || '').trim().toLowerCase();
    const password = String(data.password || '');
    if (!(await checkRateLimit('auth:' + clientIp(c), 12, 60000))) {
      metric('auth.login', 1, { outcome: 'rate_limited' });
      return c.json({ error: 'Too many attempts. Try again shortly.' }, 429);
    }
    const u = await getUserByEmail(email);
    if (!u || !passwordMatches(password, u.password_hash)) {
      metric('auth.login', 1, { outcome: 'invalid' });
      return c.json({ error: 'Email or password is incorrect.' }, 401);
    }
    await issueSession(c, u.id);
    metric('auth.login', 1, { outcome: 'success' });
    return c.json({ user: { id: u.id, name: u.name, email: u.email } });
  });

  app.post('/api/logout', async c => {
    const token = cookieValue(c, 'dsa_session');
    if (token) {
      await deleteSession(createHash('sha256').update(token).digest('hex'));
    }
    const secure = isSecureRequest(c) ? '; Secure' : '';
    c.header('Set-Cookie', `dsa_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`);
    return c.json({ ok: true });
  });

  app.post('/api/push', async c => {
    const u = await userByAuth(c);
    if (!u) return c.json({ error: 'Unauthorized push. Run "npm run push -- --auth <token>" or sign in first.' }, 401);
    if (!(await checkRateLimit('run:' + u.id, 45, 60000))) {
      return c.json({ error: 'Runner limit reached. Try again in a minute.' }, 429);
    }
    const data = await readJsonBody(c);
    const code = String(data.code || '');
    const problem = resolveProblem({ problemId: data.problemId, code, filename: data.filename });
    if (!problem) {
      return c.json({ error: 'Could not identify problem. Pass problemId, name the file <id>.cpp, or add "// dsalab-problem: <id>" in your code.' }, 400);
    }
    const graded = await gradeProblem(problem, code, 'push');
    const progress = await recordGradeResult(u.id, problem, graded);
    const updatedAtMs = Date.now();
    const payload = {
      ...graded,
      code,
      filename: data.filename || solutionFileName(problem),
      source: 'push',
      timestamp: new Date(updatedAtMs).toISOString(),
      progress
    };
    await savePushEvent({
      userId: u.id,
      problemId: problem.id,
      payloadJson: JSON.stringify(payload),
      updatedAtMs
    });
    broadcastVerified(u.id, problem.id, payload);
    return c.json({ ok: true, problem: { id: problem.id, title: problem.title, lesson: problem.lesson }, ...graded, progress });
  });

  app.post('/api/python/run', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    if (!(await checkRateLimit('run:' + u.id, 45, 60000))) {
      return c.json({ error: 'Runner limit reached. Try again in a minute.' }, 429);
    }
    const data = await readJsonBody(c);
    return c.json(await runPython(data.code, String(data.input ?? '')));
  });

  app.post('/api/push-token', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    const token = `dsa_${randomBytes(20).toString('hex')}`;
    const hash = createHash('sha256').update(token).digest('hex');
    await upsertPushToken({ tokenHash: hash, userId: u.id, createdAt: new Date().toISOString() });
    return c.json({ token });
  });

  app.post('/api/solutions/init', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    if (!isLocalWorkspaceEnabled()) {
      return c.json({ localOnly: true, error: 'Server-side workspace files are only available in local preview.' }, 501);
    }
    const data = await readJsonBody(c);
    const problem = problemById.get(data.problemId);
    if (!problem) return c.json({ error: 'Problem not found.' }, 404);
    await mkdir(solutionsDir, { recursive: true });
    const info = solutionPathFor(problem);
    let exists = false;
    let text = '';
    try {
      text = await readFile(info.absolutePath, 'utf8');
      exists = true;
    } catch {}
    if (!exists || data.overwrite === true) {
      text = starterContentFor(problem);
      await writeFile(info.absolutePath, text, 'utf8');
      return c.json({ created: !exists, overwritten: exists && data.overwrite === true, exists: true, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, text });
    }
    return c.json({ created: false, overwritten: false, exists: true, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, text });
  });

  app.post('/api/solutions/verify', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    if (!isLocalWorkspaceEnabled()) {
      return c.json({ localOnly: true, error: 'Server-side workspace files are only available in local preview.' }, 501);
    }
    if (!(await checkRateLimit('run:' + u.id, 45, 60000))) {
      return c.json({ error: 'Runner limit reached. Try again in a minute.' }, 429);
    }
    const data = await readJsonBody(c);
    const problem = problemById.get(data.problemId);
    if (!problem) return c.json({ error: 'Problem not found.' }, 404);
    const info = solutionPathFor(problem);
    let code = '';
    try {
      code = await readFile(info.absolutePath, 'utf8');
    } catch {
      return c.json({ error: `File ${info.relativePath} does not exist yet. Click "Create starter file" first.` }, 404);
    }
    const graded = await gradeProblem(problem, code, 'sync');
    const progress = await recordGradeResult(u.id, problem, graded);
    const payload = { ...graded, code, filename: info.name, source: 'sync', timestamp: new Date().toISOString(), progress };
    broadcastVerified(u.id, problem.id, payload);
    return c.json(payload);
  });

  app.post('/api/progress', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    const data = await readJsonBody(c, 70000);
    const p = data.progress;
    if (!p || typeof p !== 'object' || Array.isArray(p) || JSON.stringify(p).length > 65000) {
      return c.json({ error: 'Invalid progress data.' }, 400);
    }
    const clean = sanitizeProgress(p);
    await updateUserProgressJson(u.id, JSON.stringify(clean));
    return c.json({ progress: clean });
  });

  app.post('/api/run', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    if (!(await checkRateLimit('run:' + u.id, 45, 60000))) {
      return c.json({ error: 'Runner limit reached. Try again in a minute.' }, 429);
    }
    const data = await readJsonBody(c);
    const code = String(data.code || '');
    const input = String(data.input || '');
    if (input.length > 8000) return c.json({ error: 'Input is too long.' }, 400);
    const result = await compileAndRun(code, [input]);
    return c.json(result.compiled ? { compiled: true, ...result.results[0] } : result);
  });

  app.post('/api/grade', async c => {
    const u = await userFor(c);
    if (!u) return c.json({ error: 'Sign in to continue.' }, 401);
    if (!(await checkRateLimit('run:' + u.id, 45, 60000))) {
      return c.json({ error: 'Runner limit reached. Try again in a minute.' }, 429);
    }
    const data = await readJsonBody(c);
    const code = String(data.code || '');
    const problem = problemById.get(data.problemId);
    if (!problem) return c.json({ error: 'Problem not found.' }, 404);
    const graded = await gradeProblem(problem, code, 'inline');
    if (data.autoSave) {
      const progress = await recordGradeResult(u.id, problem, graded);
      return c.json({ ...graded, progress });
    }
    return c.json(graded);
  });

  app.all('/api/*', c => c.json({ error: 'Not found.' }, 404));

  app.notFound(c => c.json({ error: 'Not found.' }, 404));

  app.onError((error, c) => {
    console.error(error);
    return c.json({ error: error.message || 'Request failed.' }, 400);
  });
}
