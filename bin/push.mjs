#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { basename, resolve } from 'node:path';
import { homedir } from 'node:os';
import { join } from 'node:path';

const configPath = join(homedir(), '.dsalab-push.json');
const args = process.argv.slice(2);

function printUsage() {
  console.log(`DSA Lab Push CLI — verify local C++ files and sync live to the course page

Usage:
  npm run push -- --auth <token>                 Save your CLI push token once
  npm run push -- <file.cpp> [problemId]         Push & verify a C++ file
  npm run push -- --watch <file.cpp> [problemId] Auto-push whenever the file changes

Tip: Add "// dsalab-problem: <problemId>" at the top of any .cpp file or name it
     <NN>-<problemId>.cpp (e.g. 04-sum-n.cpp) so problemId is auto-detected.`);
}

async function loadConfig() {
  try { return JSON.parse(await readFile(configPath, 'utf8')); }
  catch { return {}; }
}

function parseFlags(argv) {
  const out = { positional: [], watch: false, auth: null, problemId: null, token: null, url: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') out.help = true;
    else if (a === '--watch' || a === '-w') out.watch = true;
    else if (a === '--auth') out.auth = argv[++i];
    else if (a === '--problem' || a === '-p') out.problemId = argv[++i];
    else if (a === '--token' || a === '-t') out.token = argv[++i];
    else if (a === '--url') out.url = argv[++i];
    else out.positional.push(a);
  }
  return out;
}

const flags = parseFlags(args);
if (flags.help || (!flags.auth && flags.positional.length === 0)) {
  printUsage();
  process.exit(flags.help ? 0 : 1);
}

if (flags.auth) {
  const prev = await loadConfig();
  const next = { token: flags.auth.trim(), url: (flags.url || prev.url || 'http://127.0.0.1:8766').replace(/\/$/, '') };
  await writeFile(configPath, JSON.stringify(next, null, 2), { mode: 0o600 });
  console.log(`Saved DSA Lab push config to ${configPath} (target: ${next.url})`);
  process.exit(0);
}

const config = await loadConfig();
const token = flags.token || process.env.DSA_TOKEN || config.token;
const baseUrl = (flags.url || process.env.DSA_URL || config.url || 'http://127.0.0.1:8766').replace(/\/$/, '');
const filePath = resolve(flags.positional[0]);
const problemId = flags.problemId || flags.positional[1] || undefined;

if (!token) {
  console.error('No push token configured. Copy your token from a lesson page or account page and run:\n  npm run push -- --auth <token>');
  process.exit(1);
}

async function pushOnce() {
  const code = await readFile(filePath, 'utf8');
  const res = await fetch(`${baseUrl}/api/push`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ code, problemId, filename: basename(filePath) })
  });
  const data = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
  if (!res.ok) {
    console.error(`Error (${res.status}): ${data.error || 'Push failed.'}`);
    return false;
  }
  console.log(`\n[${data.problem.id}] ${data.problem.title} (Lesson ${data.problem.lesson})`);
  if (!data.compiled) {
    console.error('Compilation failed:\n' + data.error);
    return false;
  }
  data.cases.forEach((c, i) => {
    if (c.passed) {
      console.log(`  PASS Test ${i + 1}`);
    } else {
      console.log(`  FAIL Test ${i + 1}`);
      console.log(`    Input:    ${JSON.stringify(c.input)}`);
      console.log(`    Expected: ${JSON.stringify(c.expected)}`);
      console.log(`    Actual:   ${JSON.stringify(c.actual || '')}${c.error ? ` (${c.error})` : ''}`);
    }
  });
  const allPassed = data.passed === data.total;
  console.log(allPassed
    ? `Verified ${data.passed}/${data.total} tests — synced to DSA Lab!`
    : `${data.passed}/${data.total} tests passed. Fix and save again.`);
  return allPassed;
}

const ok = await pushOnce();
if (!flags.watch) process.exit(ok ? 0 : 1);

console.log(`\nWatching ${filePath} for saves... (Ctrl+C to stop)`);
let timer = null;
watch(filePath, () => {
  clearTimeout(timer);
  timer = setTimeout(() => { pushOnce().catch(err => console.error(err.message)); }, 250);
});
