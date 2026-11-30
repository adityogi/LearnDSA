import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { cppQuizzes, dsaQuizzes, lessonQuizzes, cppExamQuestions, gradeQuiz } from '../public/quiz.js';
import { lessons, traces } from '../public/content.js';
import { cppExamples, dsaGuides } from '../public/guides.js';
import { playgroundTemplates } from '../public/editor.js';
import { externalProblemPath, externalProblemById, externalStages, externalReviewDays, setExternalStatus, advanceExternalReview, leetCodeReadyAfter, dsaReadyAfter } from '../public/dsa-path.js';
import { problemById } from '../server/problems.mjs';
import { pythonLessons, pythonLessonById, pythonStages } from '../public/python-course.js';
import { cppVideos, pythonVideos } from '../public/videos.js';

assert.equal(lessons.length, 36);
assert.ok(Object.keys(traces).length >= 25);
assert.equal(Object.keys(cppQuizzes).length, 12);
assert.equal(Object.keys(dsaQuizzes).length, 24);
assert.equal(Object.keys(lessonQuizzes).length, 36);
assert.equal(cppExamQuestions.length, 12);
assert.deepEqual(Object.keys(cppExamples).map(Number), Array.from({length:12},(_,i)=>i+1));
assert.equal(cppExamples[10].length, 4);
assert.equal(Object.keys(dsaGuides).length, 24);
assert.equal(Object.keys(playgroundTemplates).length, 4);
assert.equal(leetCodeReadyAfter, 10);
assert.equal(dsaReadyAfter, 12);
assert.equal(externalProblemPath.length, 30);
assert.equal(externalProblemById.size, externalProblemPath.length);
assert.deepEqual(externalStages.map(x => x.id), ['first', 'linear', 'structures', 'graphs-dp']);
assert.deepEqual(externalReviewDays, [2, 7, 21, 60]);
assert.ok(externalProblemPath.every(x => x.id && x.title && x.pattern && x.why && x.prompt && Number.isInteger(x.after) && x.after >= 1 && x.after <= 36 && externalStages.some(s => s.id === x.stage)));
assert.ok(externalProblemPath.every(x => x.url.startsWith('https://leetcode.com/problems/') || x.url.startsWith('https://cses.fi/problemset/task/') || x.url.startsWith('https://codeforces.com/problemset/problem/')));
assert.ok(externalProblemPath.every(x => !x.local || problemById.has(x.local)));
assert.deepEqual(['lc-2235','lc-1480','lc-412','lc-704','lc-217','lc-344'].filter(id => externalProblemById.has(id)).length, 6);
assert.equal(externalProblemById.get('lc-2235').after, leetCodeReadyAfter);
const firstReview = setExternalStatus({}, 'solved-with-help', new Date('2026-12-01T00:00:00.000Z'));
assert.equal(firstReview.nextReviewAt, '2026-12-03T00:00:00.000Z');
assert.equal(advanceExternalReview(firstReview, new Date('2026-12-03T00:00:00.000Z')).nextReviewAt, '2026-12-10T00:00:00.000Z');
assert.equal(setExternalStatus({}, 'attempted').nextReviewAt, null);
let finishedReview = firstReview;
for (let i = 0; i < externalReviewDays.length; i++) finishedReview = advanceExternalReview(finishedReview, new Date(finishedReview.nextReviewAt));
assert.equal(finishedReview.reviewStep, 4);
assert.equal(finishedReview.nextReviewAt, null);
assert.equal(pythonLessons.length, 32);
assert.deepEqual(pythonLessons.map(x => x.id), Array.from({length:32}, (_, i) => i + 1));
assert.equal(pythonLessonById(10).topic, 'Classes and OOP');
assert.deepEqual(pythonStages.map(x => [x.first, x.last]), [[1,9],[10,16],[17,25],[26,32]]);
assert.equal(Object.keys(cppVideos).length, 12);
assert.equal(Object.keys(pythonVideos).length, 32);
assert.ok(pythonLessons.filter(x => x.runMode === 'guided').every(x => x.setup && x.file && x.command && x.source));

// Verify grading across MCQ, Fill-in-the-Blank, and True/False
const q1Sample = gradeQuiz(cppQuizzes[1], [1, 0, 1, 1, '<<', '\\n', '0', 'true', 'true']);
assert.deepEqual(q1Sample.map(x => x.correct), [true, false, true, true, true, true, true, true, false]);
// Ensure empty/unanswered MCQ never falsely matches index 0
assert.equal(gradeQuiz([cppQuizzes[2][2]], [''])[0].correct, false);
assert.equal(gradeQuiz([cppQuizzes[2][2]], [undefined])[0].correct, false);

const temp = await mkdtemp(join(tmpdir(), 'dsa-lab-test-'));
const solTemp = join(temp, 'solutions');
const port = 8877;
const base = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ['server/index.mjs'], {
  cwd: new URL('..', import.meta.url),
  env: { ...process.env, PORT: String(port), DSA_DB_PATH: join(temp, 'test.sqlite'), DSA_SOLUTIONS_DIR: solTemp, DSA_RUNNER: 'local' },
  stdio: ['ignore', 'pipe', 'pipe']
});
let cookie = '';
async function waitReady() {
  for (let i = 0; i < 60; i++) {
    if (child.exitCode !== null) throw new Error('Test server stopped.');
    try { const r = await fetch(base + '/api/me'); if (r.ok) return; } catch {}
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('Test server did not start.');
}
async function api(path, data, method = 'POST', extraHeaders = {}) {
  const r = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}), ...extraHeaders },
    body: method === 'POST' ? JSON.stringify(data) : undefined
  });
  const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
  return { status: r.status, data: await r.json() };
}

try {
  await waitReady();
  const dsaPage = await fetch(base + '/dsa.html');
  assert.equal(dsaPage.status, 200);
  assert.match(await dsaPage.text(), /data-page="dsa"/);
  const pythonPage = await fetch(base + '/python.html');
  assert.equal(pythonPage.status, 200);
  assert.match(await pythonPage.text(), /data-page="python"/);
  assert.equal((await api('/api/problems', null, 'GET')).data.problems.length, 43);
  const library = (await api('/api/library', null, 'GET')).data;
  assert.equal(library.stages.length, 9);
  assert.equal(library.stages.reduce((n, s) => n + s.files.length, 0), 143);
  assert.match((await api('/api/library/file?id=tutorial%3A003%20Primitive%20Data%20Types.cpp', null, 'GET')).data.text, /int age = 21/);
  assert.match((await api('/api/library/file?id=tutorial%3A001%20Hello%20World.cpp', null, 'GET')).data.text, /Hello world/);
  assert.equal((await api('/api/library/file?id=tutorial%3A..%2F..%2Fdata.sqlite', null, 'GET')).status, 404);
  assert.equal((await api('/api/progress', null, 'GET')).status, 401);
  assert.equal((await api('/api/python/run', {code:'print(1)'})).status, 401);

  const registered = await api('/api/register', { name: 'Test Learner', email: 'test@example.invalid', password: 'a-long-test-password' });
  assert.equal(registered.status, 201);
  assert.equal((await api('/api/me', null, 'GET')).data.user.name, 'Test Learner');
  for (const lesson of pythonLessons.filter(x => x.runMode !== 'guided')) {
    const run = await api('/api/python/run', {code:lesson.code, input:lesson.input || ''});
    assert.equal(run.status, 200);
    assert.equal(run.data.ok, true, `Python lesson ${lesson.id}: ${run.data.stderr}`);
    assert.equal(run.data.stdout.trimEnd(), lesson.output, `Python lesson ${lesson.id} output`);
  }
  const pythonError = await api('/api/python/run', {code:'print(', input:''});
  assert.equal(pythonError.data.ok, false);
  assert.match(pythonError.data.stderr, /SyntaxError/);

  const saved = await api('/api/progress', {
    progress: {
      complete: [1],
      pythonComplete: [1, 1, 32, 33],
      solved: [],
      quizMisses: { 'C++ basics': 1 },
      quizScores: { 1: 2, 2: { score: 8, total: 9 }, 40: 2 },
      examMocks: [{ score: 9, total: 12, date: '2026-11-29T00:00:00.000Z' }],
      attempts: {},
      review: ['bank-account', 'invalid'],
      reflections: { 'bank-account': 'Check withdrawal boundaries.', invalid: 'Ignored' },
      externalPractice: {
        'lc-704': {status:'solved-with-help',note:'Recheck the half-open boundary.',reviewStep:0,nextReviewAt:'2026-12-03T00:00:00.000Z'},
        'lc-242': {status:'attempted',note:'a'.repeat(610),reviewStep:0,nextReviewAt:null},
        'lc-999999': {status:'solved-independently',note:'Ignored',reviewStep:0,nextReviewAt:'2026-12-03T00:00:00.000Z'},
        'lc-217': {status:'unverified',note:'Ignored',reviewStep:0,nextReviewAt:'2026-12-03T00:00:00.000Z'},
        'lc-1': {status:'solved-independently',note:'Ignored',reviewStep:0,nextReviewAt:'not-a-date'}
      },
      timedSets: []
    }
  });
  assert.deepEqual(saved.data.progress.complete, [1]);
  assert.deepEqual(saved.data.progress.pythonComplete, [1, 32]);
  assert.deepEqual(saved.data.progress.quizScores, { '1': 2, '2': { score: 8, total: 9 } });
  assert.equal(saved.data.progress.examMocks[0].score, 9);
  assert.deepEqual(saved.data.progress.review, ['bank-account']);
  assert.deepEqual(saved.data.progress.reflections, { 'bank-account': 'Check withdrawal boundaries.' });
  assert.deepEqual(Object.keys(saved.data.progress.externalPractice), ['lc-704', 'lc-242']);
  assert.equal(saved.data.progress.externalPractice['lc-704'].status, 'solved-with-help');
  assert.equal(saved.data.progress.externalPractice['lc-242'].note.length, 600);
  assert.deepEqual((await api('/api/progress', null, 'GET')).data.progress.complete, [1]);
  assert.deepEqual((await api('/api/progress', null, 'GET')).data.progress.pythonComplete, [1, 32]);
  assert.equal((await api('/api/progress', null, 'GET')).data.progress.externalPractice['lc-704'].reviewStep, 0);

  const firstCookie = cookie;
  assert.equal((await api('/api/register', { name: 'Other Learner', email: 'other@example.invalid', password: 'another-long-password' })).status, 201);
  assert.deepEqual((await api('/api/progress', null, 'GET')).data.progress, {});
  cookie = firstCookie;
  assert.deepEqual((await api('/api/progress', null, 'GET')).data.progress.complete, [1]);

  const wrong = await api('/api/grade', { problemId: 'sum-two', code: '#include <iostream>\nint main(){std::cout << 0;}' });
  assert.equal(wrong.data.passed, 1);
  const right = await api('/api/grade', { problemId: 'sum-two', code: '#include <iostream>\nint main(){int a,b;std::cin>>a>>b;std::cout<<a+b<<"\\n";}' });
  assert.equal(right.data.passed, right.data.total);
  const accountCode = '#include <iostream>\n#include <string>\nusing namespace std; class Account { long long b; public: Account(long long x):b(x){} bool deposit(long long x){if(x<=0)return false;b+=x;return true;} bool withdraw(long long x){if(x<=0||x>b)return false;b-=x;return true;} long long balance()const{return b;} }; int main(){long long x;int q;cin>>x>>q;Account a(x);while(q--){string s;cin>>s;if(s=="balance")cout<<a.balance()<<"\\n";else{cin>>x;cout<<((s=="deposit"?a.deposit(x):a.withdraw(x))?"YES":"NO")<<"\\n";}}}';
  const account = await api('/api/grade', { problemId: 'bank-account', code: accountCode });
  assert.equal(account.data.passed, account.data.total);
  const topoCode = '#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std; int main(){int n,m;cin>>n>>m;vector<vector<int>> g(n);vector<int>d(n);while(m--){int u,v;cin>>u>>v;g[u].push_back(v);d[v]++;}queue<int>q;for(int i=0;i<n;i++)if(!d[i])q.push(i);int seen=0;while(!q.empty()){int u=q.front();q.pop();seen++;for(int v:g[u])if(!--d[v])q.push(v);}cout<<(seen==n?"YES":"NO")<<"\\n";}';
  const topo = await api('/api/grade', { problemId: 'course-order', code: topoCode });
  assert.equal(topo.data.passed, topo.data.total);
  const compile = await api('/api/run', { code: 'int main( {', input: '' });
  assert.equal(compile.data.compiled, false);

  // Test local solution file init & verify
  const initRes = await api('/api/solutions/init', { problemId: 'even-odd', overwrite: false });
  assert.equal(initRes.status, 200);
  assert.equal(initRes.data.created, true);
  await writeFile(join(solTemp, initRes.data.filename), '#include <iostream>\nint main(){int n;std::cin>>n;std::cout<<(n%2==0?"EVEN":"ODD")<<"\\n";return 0;}\n');
  const verifyRes = await api('/api/solutions/verify', { problemId: 'even-odd' });
  assert.equal(verifyRes.status, 200);
  assert.equal(verifyRes.data.passed, verifyRes.data.total);
  assert.ok(verifyRes.data.progress.solved.includes('even-odd'));

  // Test CLI push token & /api/push auto-detection via comment
  const tokRes = await api('/api/push-token', {});
  assert.equal(tokRes.status, 200);
  assert.match(tokRes.data.token, /^dsa_[a-f0-9]{40}$/);
  const savedCookie = cookie;
  cookie = ''; // simulate uncookied CLI request
  const pushRes = await api('/api/push', {
    code: '// dsalab-problem: gcd-pair\n#include <iostream>\nint main(){long long a,b;std::cin>>a>>b;while(b){long long t=a%b;a=b;b=t;}std::cout<<a<<"\\n";}',
    filename: 'my_gcd.cpp'
  }, 'POST', { Authorization: `Bearer ${tokRes.data.token}` });
  assert.equal(pushRes.status, 200);
  assert.equal(pushRes.data.problem.id, 'gcd-pair');
  assert.equal(pushRes.data.passed, pushRes.data.total);
  assert.ok(pushRes.data.progress.solved.includes('gcd-pair'));
  cookie = savedCookie;
  const latestPush = await api('/api/push/latest?problemId=gcd-pair&since=0', null, 'GET');
  assert.equal(latestPush.status, 200);
  assert.equal(latestPush.data.event?.payload?.source, 'push');
  assert.equal(latestPush.data.event?.payload?.passed, latestPush.data.event?.payload?.total);

  await api('/api/logout', {});
  assert.equal((await api('/api/progress', null, 'GET')).status, 401);
  assert.equal((await api('/api/login', { email: 'test@example.invalid', password: 'wrong-password' })).status, 401);
  assert.equal((await api('/api/login', { email: 'test@example.invalid', password: 'a-long-test-password' })).status, 200);
  const reloaded = (await api('/api/progress', null, 'GET')).data.progress;
  assert.deepEqual(reloaded.complete, [1]);
  assert.ok(reloaded.solved.includes('even-odd'));
  assert.ok(reloaded.solved.includes('gcd-pair'));
  console.log('Smoke checks passed: 36 C++/DSA lessons, 32 Python lessons, videos, 43 problems, local file verify, CLI push, persistence, auth.');
} finally {
  child.kill('SIGTERM');
  await rm(temp, { recursive: true, force: true });
}
