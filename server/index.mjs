import http from 'node:http';
import { readFile, mkdtemp, rm, writeFile, mkdir, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { join, extname, resolve, sep, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { randomBytes, scryptSync, createHash, timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { problems, problemById, publicProblem, solutionFileName } from './problems.mjs';
import { libraryCatalog, libraryFile } from './library.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const publicDir = join(root, 'public');
const solutionsDir = resolve(process.env.DSA_SOLUTIONS_DIR || join(root, 'solutions'));
const db = new DatabaseSync(process.env.DSA_DB_PATH || join(root, 'data.sqlite'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL, progress_json TEXT NOT NULL DEFAULT '{}', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL,
  FOREIGN KEY(user_id) REFERENCES users(id)
);
CREATE TABLE IF NOT EXISTS push_tokens (
  token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL,
  FOREIGN KEY(user_id) REFERENCES users(id)
);`);

const pages = new Set(['index.html', 'course.html', 'dsa.html', 'python.html', 'lesson.html', 'practice.html', 'mock.html', 'progress.html', 'resources.html', 'account.html', 'playground.html']);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8'};
const rate = new Map();
const streamClients = new Map(); // userId -> Set<{ problemId, send }>
const host = '127.0.0.1'; // The native C++ runner is strictly for local development.
const port = Number(process.env.PORT || 8766);

function json(res, status, data, headers = {}) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers});
  res.end(JSON.stringify(data));
}
function cookie(req, key) {
  return (req.headers.cookie || '').split(';').map(x=>x.trim()).find(x=>x.startsWith(key+'='))?.slice(key.length+1);
}
function userFor(req) {
  const token = cookie(req, 'dsa_session');
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const hash = createHash('sha256').update(token).digest('hex');
  return db.prepare(`SELECT users.id, users.name, users.email, users.progress_json
    FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?`).get(hash, Date.now()) || null;
}
function userByAuth(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim();
    if (!/^dsa_[a-f0-9]{40}$/.test(token)) return null;
    const hash = createHash('sha256').update(token).digest('hex');
    return db.prepare(`SELECT users.id, users.name, users.email, users.progress_json
      FROM push_tokens JOIN users ON users.id = push_tokens.user_id
      WHERE push_tokens.token_hash = ?`).get(hash) || null;
  }
  return userFor(req);
}
function issueSession(res, userId) {
  const token = randomBytes(32).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').run(hash,userId,Date.now()+30*86400000);
  res.setHeader('Set-Cookie', `dsa_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000`);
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
async function body(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 40000) throw new Error('Request is too large.');
  }
  try { return JSON.parse(raw || '{}'); } catch { throw new Error('Invalid JSON.'); }
}
function throttle(key, limit, windowMs) {
  const now = Date.now();
  const times = (rate.get(key) || []).filter(t=>now-t<windowMs);
  if (times.length >= limit) return false;
  times.push(now); rate.set(key,times); return true;
}
function normalizeOutput(value) { return value.replace(/\r/g,'').trimEnd(); }

function sanitizeProgress(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  return {
    complete: Array.isArray(p.complete) ? [...new Set(p.complete.filter(n=>Number.isInteger(n)&&n>=1&&n<=36))].slice(0,36) : [],
    pythonComplete: Array.isArray(p.pythonComplete) ? [...new Set(p.pythonComplete.filter(n=>Number.isInteger(n)&&n>=1&&n<=10))].slice(0,10) : [],
    solved: Array.isArray(p.solved) ? [...new Set(p.solved.filter(id=>problemById.has(id)))].slice(0,problems.length) : [],
    quizMisses: Object.fromEntries(Object.entries(p.quizMisses||{}).filter(([k,v])=>/^[a-z0-9 &-]{1,50}$/i.test(k)&&Number.isInteger(v)&&v>=0&&v<1000)),
    quizScores: Object.fromEntries(Object.entries(p.quizScores||{}).filter(([k,v])=>{
      if (!/^(?:[1-9]|[12][0-9]|3[0-6])$/.test(k)) return false;
      if (Number.isInteger(v) && v >= 0 && v <= 50) return true;
      return v && typeof v === 'object' && !Array.isArray(v) && Number.isInteger(v.score) && Number.isInteger(v.total) && v.score >= 0 && v.total >= 1 && v.total <= 50 && v.score <= v.total;
    }).map(([k,v]) => Number.isInteger(v) ? [k, v] : [k, {score: v.score, total: v.total}])),
    examMocks: Array.isArray(p.examMocks) ? p.examMocks.slice(-20).filter(x=>x&&Number.isInteger(x.score)&&x.score>=0&&x.score<=12&&x.total===12&&typeof x.date==='string'&&!Number.isNaN(Date.parse(x.date))).map(x=>({score:x.score,total:12,date:x.date})) : [],
    attempts: Object.fromEntries(Object.entries(p.attempts||{}).filter(([k,v])=>problemById.has(k)&&Number.isInteger(v)&&v>=0&&v<1000)),
    review: Array.isArray(p.review) ? [...new Set(p.review.filter(id=>problemById.has(id)))].slice(0,problems.length) : [],
    reflections: Object.fromEntries(Object.entries(p.reflections||{}).filter(([id,note])=>problemById.has(id)&&typeof note==='string').slice(0,problems.length).map(([id,note])=>[id,note.slice(0,600)])),
    timedSets: Array.isArray(p.timedSets) ? p.timedSets.slice(-30).filter(x=>x&&typeof x==='object'&&Number.isFinite(x.score)&&Number.isFinite(x.duration)) : []
  };
}

function loadUserProgress(userId) {
  const row = db.prepare('SELECT progress_json FROM users WHERE id = ?').get(userId);
  const parsed = row ? JSON.parse(row.progress_json || '{}') : {};
  return sanitizeProgress(parsed) || {complete:[],pythonComplete:[],solved:[],quizMisses:{},quizScores:{},examMocks:[],attempts:{},review:[],reflections:{},timedSets:[]};
}

function recordGradeResult(userId, problem, gradeResult) {
  const progress = loadUserProgress(userId);
  progress.attempts[problem.id] = (progress.attempts[problem.id] || 0) + 1;
  const all = gradeResult.compiled && gradeResult.passed === gradeResult.total;
  if (all) {
    if (!progress.solved.includes(problem.id)) progress.solved.push(problem.id);
  } else {
    progress.quizMisses[problem.topic] = (progress.quizMisses[problem.topic] || 0) + 1;
  }
  const clean = sanitizeProgress(progress);
  db.prepare('UPDATE users SET progress_json = ? WHERE id = ?').run(JSON.stringify(clean), userId);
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

function runProcess(cmd, args, input = '', timeoutMs = 3000, options = {}) {
  return new Promise(resolveResult => {
    const child = spawn(cmd, args, {stdio:['pipe','pipe','pipe'], detached:true, ...options});
    let stdout = '', stderr = '', ended = false, tooMuch = false, timedOut = false;
    const finish = result => { if (!ended) { ended = true; clearTimeout(timer); resolveResult(result); } };
    const stop = () => { try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); } };
    const timer = setTimeout(() => { timedOut = true; stop(); }, timeoutMs);
    child.stdout.on('data', chunk => { stdout += chunk; if (stdout.length > 64000) { tooMuch = true; stop(); } });
    child.stderr.on('data', chunk => { stderr += chunk; if (stderr.length > 64000) { tooMuch = true; stop(); } });
    child.on('error', error => finish({ok:false, stdout, stderr:error.message}));
    child.on('close', code => finish({ok:code===0 && !timedOut && !tooMuch, code, stdout:stdout.slice(0,64000), stderr:stderr.slice(0,64000), timedOut, tooMuch}));
    child.stdin.end(input);
  });
}
async function compileAndRun(code, inputs) {
  if (typeof code !== 'string' || !code.trim() || code.length > 12000) throw new Error('Code must be 1–12,000 characters.');
  const dir = await mkdtemp(join(tmpdir(), 'dsa-lab-'));
  try {
    const source = join(dir, 'answer.cpp'), binary = join(dir, 'answer');
    await writeFile(source, code);
    const build = await runProcess('/usr/bin/clang++', ['-std=c++17','-O0','-Wall',source,'-o',binary], '', 8000);
    if (!build.ok) return {compiled:false, error:build.timedOut?'Compilation timed out.':build.stderr || 'Compilation failed.'};
    const results = [];
    for (const input of inputs) results.push(await runProcess(binary, [], input, 2000));
    return {compiled:true, results};
  } finally { await rm(dir,{recursive:true,force:true}); }
}

async function runPython(code, input) {
  if (typeof code !== 'string' || !code.trim() || code.length > 12000) throw new Error('Code must be 1–12,000 characters.');
  if (typeof input !== 'string' || input.length > 4000) throw new Error('Input must be at most 4,000 characters.');
  const dir = await mkdtemp(join(tmpdir(), 'dsa-lab-python-'));
  try {
    const source = join(dir, 'example.py');
    await writeFile(source, code);
    return await runProcess(process.env.DSA_PYTHON_BIN || 'python3', ['-I', '-B', source], input, 2000, {cwd:dir});
  } finally { await rm(dir, {recursive:true, force:true}); }
}

async function gradeProblem(problem, code) {
  const result = await compileAndRun(code, problem.tests.map(t=>t.input));
  if (!result.compiled) return { compiled: false, error: result.error };
  const cases = result.results.map((r,i)=>({
    input: problem.tests[i].input,
    expected: problem.tests[i].expected,
    actual: r.stdout,
    passed: r.ok && normalizeOutput(r.stdout)===normalizeOutput(problem.tests[i].expected),
    error: r.timedOut ? 'Time limit exceeded' : r.tooMuch ? 'Too much output' : r.stderr || null
  }));
  return { compiled: true, passed: cases.filter(c=>c.passed).length, total: cases.length, cases };
}

async function handleSolutionsStream(req, res, urlObj) {
  const u = userFor(req);
  if (!u) return json(res, 401, {error:'Sign in to watch local solution files.'});
  const problemId = urlObj.searchParams.get('problemId');
  const problem = problemById.get(problemId);
  if (!problem) return json(res, 404, {error:'Problem not found.'});

  const info = solutionPathFor(problem);
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  const send = (event, data) => {
    if (!res.writableEnded) res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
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
    if (verifying) return;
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
      const graded = await gradeProblem(problem, snap.text);
      const progress = recordGradeResult(u.id, problem, graded);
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
    if (dirWatcher) return;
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
  const keepAlive = setInterval(() => { if (!res.writableEnded) res.write(': ping\n\n'); }, 25000);

  req.on('close', () => {
    clearTimeout(debounceTimer);
    clearInterval(pollTimer);
    clearInterval(keepAlive);
    dirWatcher?.close();
    const set = streamClients.get(u.id);
    if (set) {
      set.delete(listener);
      if (set.size === 0) streamClients.delete(u.id);
    }
  });
}

async function api(req, res, path, urlObj) {
  if (req.method === 'GET' && path === '/api/me') {
    const u = userFor(req); return json(res,200,{user:u?{id:u.id,name:u.name,email:u.email}:null});
  }
  if (req.method === 'GET' && path === '/api/problems') return json(res,200,{problems:problems.map(publicProblem)});
  if (req.method === 'GET' && path === '/api/library') return json(res,200,await libraryCatalog());
  if (req.method === 'GET' && path === '/api/library/file') {
    const id = urlObj.searchParams.get('id');
    const file = await libraryFile(id);
    return file ? json(res,200,file) : json(res,404,{error:'Library file not found.'});
  }
  if (req.method === 'GET' && path === '/api/progress') {
    const u=userFor(req); return u?json(res,200,{progress:JSON.parse(u.progress_json)}):json(res,401,{error:'Sign in to save your progress.'});
  }
  if (req.method === 'GET' && path === '/api/solutions/info') {
    const u = userFor(req);
    if (!u) return json(res, 401, {error:'Sign in to access local solution files.'});
    const problem = problemById.get(urlObj.searchParams.get('problemId'));
    if (!problem) return json(res, 404, {error:'Problem not found.'});
    const info = solutionPathFor(problem);
    try {
      const code = await readFile(info.absolutePath, 'utf8');
      return json(res, 200, { exists: true, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, code: code.slice(0, 12000) });
    } catch {
      return json(res, 200, { exists: false, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, code: '' });
    }
  }
  if (req.method === 'GET' && path === '/api/solutions/stream') {
    return handleSolutionsStream(req, res, urlObj);
  }
  if (req.method !== 'POST') return json(res,405,{error:'Method not allowed.'});
  const origin = req.headers.origin;
  if (origin && origin !== `http://${host}:${port}`) return json(res,403,{error:'Invalid request origin.'});
  const data=await body(req);
  if (path === '/api/register') {
    const email=String(data.email||'').trim().toLowerCase(), name=String(data.name||'').trim(), password=String(data.password||'');
    if (!throttle('auth:'+req.socket.remoteAddress,12,60000)) return json(res,429,{error:'Too many attempts. Try again shortly.'});
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || name.length<2 || name.length>60 || password.length<10 || password.length>200) return json(res,400,{error:'Enter a name, valid email, and password of at least 10 characters.'});
    const id=randomBytes(16).toString('hex');
    try { db.prepare('INSERT INTO users(id,name,email,password_hash,created_at) VALUES(?,?,?,?,?)').run(id,name,email,hashPassword(password),new Date().toISOString()); }
    catch { return json(res,409,{error:'An account with that email already exists.'}); }
    issueSession(res,id); return json(res,201,{user:{id,name,email}});
  }
  if (path === '/api/login') {
    const email=String(data.email||'').trim().toLowerCase(), password=String(data.password||'');
    if (!throttle('auth:'+req.socket.remoteAddress,12,60000)) return json(res,429,{error:'Too many attempts. Try again shortly.'});
    const u=db.prepare('SELECT * FROM users WHERE email=?').get(email);
    if (!u || !passwordMatches(password,u.password_hash)) return json(res,401,{error:'Email or password is incorrect.'});
    issueSession(res,u.id); return json(res,200,{user:{id:u.id,name:u.name,email:u.email}});
  }
  if (path === '/api/logout') {
    const token=cookie(req,'dsa_session');
    if (token) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(createHash('sha256').update(token).digest('hex'));
    res.setHeader('Set-Cookie','dsa_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
    return json(res,200,{ok:true});
  }

  if (path === '/api/push') {
    const u = userByAuth(req);
    if (!u) return json(res, 401, {error:'Unauthorized push. Run "npm run push -- --auth <token>" or sign in first.'});
    if (!throttle('run:'+u.id, 45, 60000)) return json(res, 429, {error:'Runner limit reached. Try again in a minute.'});
    const code = String(data.code || '');
    const problem = resolveProblem({ problemId: data.problemId, code, filename: data.filename });
    if (!problem) {
      return json(res, 400, {error:'Could not identify problem. Pass problemId, name the file <id>.cpp, or add "// dsalab-problem: <id>" in your code.'});
    }
    const graded = await gradeProblem(problem, code);
    const progress = recordGradeResult(u.id, problem, graded);
    const payload = { ...graded, code, filename: data.filename || solutionFileName(problem), source: 'push', timestamp: new Date().toISOString(), progress };
    broadcastVerified(u.id, problem.id, payload);
    return json(res, 200, { ok: true, problem: { id: problem.id, title: problem.title, lesson: problem.lesson }, ...graded, progress });
  }

  const u=userFor(req);
  if (!u) return json(res,401,{error:'Sign in to continue.'});
  if (path === '/api/python/run') {
    if (!throttle('run:'+u.id,45,60000)) return json(res,429,{error:'Runner limit reached. Try again in a minute.'});
    return json(res,200,await runPython(data.code, String(data.input ?? '')));
  }
  if (path === '/api/push-token') {
    const token = `dsa_${randomBytes(20).toString('hex')}`;
    const hash = createHash('sha256').update(token).digest('hex');
    db.prepare(`INSERT INTO push_tokens(token_hash,user_id,created_at) VALUES(?,?,?)
      ON CONFLICT(user_id) DO UPDATE SET token_hash=excluded.token_hash, created_at=excluded.created_at`).run(hash, u.id, new Date().toISOString());
    return json(res, 200, { token });
  }
  if (path === '/api/solutions/init') {
    const problem = problemById.get(data.problemId);
    if (!problem) return json(res, 404, {error:'Problem not found.'});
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
      return json(res, 200, { created: !exists, overwritten: exists && data.overwrite === true, exists: true, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, text });
    }
    return json(res, 200, { created: false, overwritten: false, exists: true, filename: info.name, relativePath: info.relativePath, absolutePath: info.absolutePath, text });
  }
  if (path === '/api/solutions/verify') {
    if (!throttle('run:'+u.id, 45, 60000)) return json(res, 429, {error:'Runner limit reached. Try again in a minute.'});
    const problem = problemById.get(data.problemId);
    if (!problem) return json(res, 404, {error:'Problem not found.'});
    const info = solutionPathFor(problem);
    let code = '';
    try { code = await readFile(info.absolutePath, 'utf8'); }
    catch { return json(res, 404, {error:`File ${info.relativePath} does not exist yet. Click "Create starter file" first.`}); }
    const graded = await gradeProblem(problem, code);
    const progress = recordGradeResult(u.id, problem, graded);
    const payload = { ...graded, code, filename: info.name, source: 'sync', timestamp: new Date().toISOString(), progress };
    broadcastVerified(u.id, problem.id, payload);
    return json(res, 200, payload);
  }
  if (path === '/api/progress') {
    const p=data.progress;
    if (!p || typeof p!=='object' || Array.isArray(p) || JSON.stringify(p).length>32000) return json(res,400,{error:'Invalid progress data.'});
    const clean = sanitizeProgress(p);
    db.prepare('UPDATE users SET progress_json=? WHERE id=?').run(JSON.stringify(clean),u.id);
    return json(res,200,{progress:clean});
  }
  if (path === '/api/run' || path === '/api/grade') {
    if (!throttle('run:'+u.id,45,60000)) return json(res,429,{error:'Runner limit reached. Try again in a minute.'});
    const code=String(data.code||'');
    if (path === '/api/run') {
      const input=String(data.input||'');
      if (input.length>8000) return json(res,400,{error:'Input is too long.'});
      const result=await compileAndRun(code,[input]);
      return json(res,200,result.compiled?{compiled:true,...result.results[0]}:result);
    }
    const problem=problemById.get(data.problemId);
    if (!problem) return json(res,404,{error:'Problem not found.'});
    const graded = await gradeProblem(problem, code);
    if (data.autoSave) {
      const progress = recordGradeResult(u.id, problem, graded);
      return json(res, 200, { ...graded, progress });
    }
    return json(res, 200, graded);
  }
  return json(res,404,{error:'Not found.'});
}
async function staticFile(req,res,path) {
  if (req.method!=='GET' && req.method!=='HEAD') return json(res,405,{error:'Method not allowed.'});
  let name=decodeURIComponent(path).replace(/^\//,'') || 'index.html';
  if (name.endsWith('/')) name+='index.html';
  if (name.includes('..') || name.startsWith('.') || (name.endsWith('.html') && !pages.has(name))) return json(res,404,{error:'Not found.'});
  const file=resolve(publicDir,name);
  if (!file.startsWith(publicDir+sep)) return json(res,404,{error:'Not found.'});
  try {
    const contents=await readFile(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':contents.length,'Cache-Control':'no-cache'});
    if (req.method==='HEAD') res.end(); else res.end(contents);
  } catch { json(res,404,{error:'Not found.'}); }
}

http.createServer(async(req,res)=>{
  try {
    const urlObj = new URL(req.url,`http://${host}:${port}`);
    const path = urlObj.pathname;
    if (path.startsWith('/api/')) await api(req,res,path,urlObj);
    else await staticFile(req,res,path);
  } catch (error) { json(res,400,{error:error.message||'Request failed.'}); }
}).listen(port,host,()=>console.log(`DSA Lab local preview: http://${host}:${port}/`));
