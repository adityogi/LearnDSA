import { weeks, lessons, lessonById, traces, sources } from './content.js';
import { lessonQuizzes, cppExamQuestions, gradeQuiz } from './quiz.js';
import { cppExamples, dsaGuides, problemGuides } from './guides.js';
import { attachCodeEditor, playgroundTemplates } from './editor.js';
import { leetCodeReadyAfter, dsaReadyAfter, externalStages, externalProblemPath, externalReviewDays, setExternalStatus, advanceExternalReview, lessonLearningBridges, dsaFoundations, dsaMath, dsaStarterTopics } from './dsa-path.js';
import { pythonLessons, pythonLessonById, pythonStages } from './python-course.js';
import { cppVideos, pythonVideos } from './videos.js';
import {
  supportsFolderWatch,
  loadSavedDirHandle,
  pickSolutionsDirectory,
  checkDirPermission,
  readSolutionFile,
  writeSolutionFile,
  sha256Hex,
  starterContentFor
} from './workspace-fs.js';

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const defaultProgress = () => ({complete:[],pythonComplete:[],solved:[],quizMisses:{},quizScores:{},examMocks:[],attempts:{},review:[],reflections:{},externalPractice:{},timedSets:[]});
const state = {user:null,capabilities:{localWorkspace:true,sandboxRunner:false,postgres:false},progress:defaultProgress(),problems:[],theme:localStorage.getItem('dsa_theme')||'light'};
document.documentElement.dataset.theme=state.theme;
let activeStream = null;
let activeWatchTimer = null;
let activePushTimer = null;
let traceTimer = null;

async function request(path, options={}) {
  const response=await fetch(path,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
  const data=await response.json().catch(()=>({error:'Unexpected server response.'}));
  if(!response.ok) throw new Error(data.error||`Request failed (${response.status}).`);
  return data;
}
const post = (path,data) => request(path,{method:'POST',body:JSON.stringify(data)});
function toast(message) { const node=$('#toast'); node.textContent=message; node.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove('show'),3800); }
function progressPercent() { return Math.round(state.progress.complete.length/lessons.length*100); }
function cppPercent() { return Math.round(state.progress.complete.filter(id=>id<=12).length/12*100); }
function firstNext() { return lessons.find(x=>x.id<=12&&!state.progress.complete.includes(x.id)) || lessons.find(x=>!state.progress.complete.includes(x.id)) || lessons[0]; }
function cppProblems() { return state.problems.filter(x=>x.lesson<=12); }
function lessonUrl(id) { return `/lesson.html?id=${id}`; }
function problemUrl(id, set='') { return `/practice.html?id=${encodeURIComponent(id)}${set?`&set=${encodeURIComponent(set)}`:''}`; }
function pill(text, cls='') { return `<span class="pill ${cls}">${esc(text)}</span>`; }
function authLink() { return `/account.html?redirect=${encodeURIComponent(location.pathname+location.search)}`; }

function quizResultFor(id) {
  const entry = state.progress.quizScores?.[id];
  const qs = lessonQuizzes[id] || [];
  if (entry && typeof entry === 'object') {
    const total = entry.total || qs.length || 1;
    return { score: entry.score, total, passed: entry.score >= Math.ceil(total * 0.7), legacy: false };
  }
  if (Number.isInteger(entry)) {
    const isLegacyTwo = entry <= 2 && qs.length > 2;
    const total = isLegacyTwo ? 2 : (qs.length || 2);
    return { score: entry, total, passed: entry >= Math.ceil(total * 0.7), legacy: isLegacyTwo };
  }
  return null;
}
function countCppQuizzesPassed() {
  return lessons.filter(l => l.id <= 12 && quizResultFor(l.id)?.passed).length;
}
function pushTokenKey() { return state.user ? `dsa_push_token_${state.user.id}` : 'dsa_push_token'; }
function getSavedPushToken() { return localStorage.getItem(pushTokenKey()) || ''; }
function cliAuthCommand(token) {
  const isDefaultLocal = location.origin === 'http://127.0.0.1:8766';
  return isDefaultLocal ? `npm run push -- --auth ${token}` : `npm run push -- --auth ${token} --url ${location.origin}`;
}

function inlineFormat(raw) {
  const tokens = [];
  let text = String(raw ?? '').replace(/`([^`]+)`/g, (_, code) => {
    const idx = tokens.length;
    tokens.push(`<code>${esc(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });
  text = esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
}

function renderRichText(source) {
  const text = String(source ?? '').replace(/\r\n/g, '\n');
  const codeBlocks = [];
  const withPlaceholders = text.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(code.replace(/\n$/, ''));
    return `\n\n\u0000BLOCK${idx}\u0000\n\n`;
  });

  const blocks = withPlaceholders.split(/\n{2,}/).map(b => b.trim()).filter(Boolean);
  return blocks.map(block => {
    const codeMatch = block.match(/^\u0000BLOCK(\d+)\u0000$/);
    if (codeMatch) {
      const rawCode = codeBlocks[Number(codeMatch[1])];
      return `<div class="note-code-wrap"><pre class="note-code"><code>${esc(rawCode)}</code></pre><button type="button" class="note-copy" data-copy-text="${esc(rawCode)}">Copy</button></div>`;
    }
    const lines = block.split('\n').map(l => l.trimEnd());
    // Markdown table
    if (lines.length >= 2 && lines[0].trim().startsWith('|') && /^\|[\s:-|]+\|$/.test(lines[1].trim())) {
      const parseRow = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => inlineFormat(c.trim()));
      const headers = parseRow(lines[0]);
      const rows = lines.slice(2).filter(l => l.trim().startsWith('|')).map(parseRow);
      return `<div class="note-table-wrap"><table class="note-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    // Bullet or numbered lists (possibly preceded by a short lead-in line)
    const isBullet = l => /^[•\-]\s+/.test(l.trim());
    const isOrdered = l => /^\d+\.\s+/.test(l.trim());
    const firstListIdx = lines.findIndex(l => isBullet(l) || isOrdered(l));
    if (firstListIdx !== -1 && lines.slice(firstListIdx).every(l => isBullet(l) || isOrdered(l) || /^\s{2,}/.test(l))) {
      const lead = firstListIdx > 0 ? `<p>${lines.slice(0, firstListIdx).map(inlineFormat).join('<br>')}</p>` : '';
      const ordered = isOrdered(lines[firstListIdx]);
      const items = [];
      for (const l of lines.slice(firstListIdx)) {
        if (isBullet(l) || isOrdered(l)) items.push([l.trim().replace(/^(?:[•\-]|\d+\.)\s+/, '')]);
        else if (items.length) items[items.length - 1].push(l.trim());
      }
      const tag = ordered ? 'ol' : 'ul';
      return `${lead}<${tag} class="note-list">${items.map(parts => `<li>${parts.map(inlineFormat).join('<br>')}</li>`).join('')}</${tag}>`;
    }
    return `<p>${lines.map(inlineFormat).join('<br>')}</p>`;
  }).join('');
}

function renderQuizPrompt(prompt) {
  const text = String(prompt ?? '').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  if (lines.length === 1) return inlineFormat(text);
  const head = inlineFormat(lines[0]);
  const rest = lines.slice(1).join('\n');
  return `<span class="quiz-prompt-lead">${head}</span><pre class="quiz-code">${esc(rest)}</pre>`;
}

function renderQuestionFieldset(q, qi, prefix) {
  const type = q.type || 'mcq';
  const typeLabel = type === 'fib' ? 'Fill in the blank' : type === 'tf' ? 'True / False' : 'Multiple choice';
  let bodyHtml = '';
  if (type === 'fib') {
    bodyHtml = `<div class="fib-wrap"><input type="text" class="fib-input" name="${prefix}-${qi}" placeholder="Type your answer here…" autocomplete="off" spellcheck="false">${q.hint ? `<button type="button" class="btn ghost small fib-hint-btn" data-hint-target="${prefix}-hint-${qi}">Show hint</button>` : ''}</div>${q.hint ? `<p class="fib-hint" id="${prefix}-hint-${qi}" hidden>Hint: ${esc(q.hint)}</p>` : ''}`;
  } else if (type === 'tf') {
    bodyHtml = `<div class="tf-options"><label class="quiz-option tf-option"><input type="radio" name="${prefix}-${qi}" value="true"><span>True</span></label><label class="quiz-option tf-option"><input type="radio" name="${prefix}-${qi}" value="false"><span>False</span></label></div>`;
  } else {
    bodyHtml = `<div class="quiz-options">${q.options.map((o, i) => `<label class="quiz-option"><input type="radio" name="${prefix}-${qi}" value="${i}"><span>${inlineFormat(o)}</span></label>`).join('')}</div>`;
  }
  return `<div class="quiz-question" role="group" aria-labelledby="${prefix}-title-${qi}" id="${prefix}-q-${qi}" data-qtype="${type}"><div class="quiz-q-head"><span class="q-num">Question ${qi + 1}</span><span class="q-type ${type}">${typeLabel}</span></div><div class="quiz-q-title" id="${prefix}-title-${qi}">${renderQuizPrompt(q.prompt)}</div>${bodyHtml}<div class="q-inline-feedback" id="${prefix}-fb-${qi}"></div></div>`;
}

function collectQuestionAnswers(questions, prefix) {
  return questions.map((q, i) => {
    if (q.type === 'fib') return $(`input[name="${prefix}-${i}"]`)?.value ?? '';
    return $(`input[name="${prefix}-${i}"]:checked`)?.value;
  });
}

function applyQuestionFeedback(questions, results, prefix) {
  results.forEach((r, i) => {
    const fs = $(`#${prefix}-q-${i}`);
    const fb = $(`#${prefix}-fb-${i}`);
    if (!fs || !fb) return;
    fs.classList.remove('is-correct', 'is-wrong');
    fs.classList.add(r.correct ? 'is-correct' : 'is-wrong');
    fb.innerHTML = `<div class="q-result-line ${r.correct ? 'good' : 'bad'}"><strong>${r.correct ? '✓ Correct' : `× Expected: ${esc(r.displayAnswer)}`}</strong><span>${inlineFormat(r.explanation)}</span></div>`;
  });
}

function copyButtonsInit(root = document) {
  $$('[data-copy-text]', root).forEach(btn => {
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copyText);
        const orig = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        toast('Clipboard unavailable — select and copy manually.');
      }
    };
  });
}

function shell() {
  const nav=[['Home','/index.html','home'],['Learn C++','/course.html','course'],['DSA','/dsa.html','dsa'],['Python','/python.html','python'],['Library','/resources.html','resources'],['Practice','/practice.html','practice'],['Progress','/progress.html','progress']];
  $('#shell').innerHTML=`<header class="shell-header"><div class="header-inner">
    <a class="brand" href="/index.html" aria-label="DSA Lab home"><span class="brand-mark">&lt;/&gt;</span><span>DSA Lab<small>Start here. Go far.</small></span></a>
    <nav class="top-nav" id="top-nav" aria-label="Main navigation">${nav.map(([label,url,key])=>`<a href="${url}" class="${page===key?'active':''}">${label}</a>`).join('')}<details class="more-nav"><summary>More</summary><div><a href="/mock.html">Exam & timed sets</a><a href="/playground.html">Playground</a></div></details></nav>
    <div class="header-actions"><button class="icon-btn" id="theme-toggle" aria-label="Switch color theme" title="Switch color theme">${state.theme==='light'?'☾':'☀'}</button>
    ${state.user?`<a class="avatar" href="/account.html" title="Account: ${esc(state.user.name)}">${esc(state.user.name[0].toUpperCase())}</a>`:`<a class="btn dark small" href="${authLink()}">Sign in</a>`}
    <button class="icon-btn mobile-menu" id="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button></div></div></header>`;
  $('#theme-toggle').onclick=()=>{state.theme=state.theme==='light'?'dark':'light';localStorage.setItem('dsa_theme',state.theme);document.documentElement.dataset.theme=state.theme;$('#theme-toggle').textContent=state.theme==='light'?'☾':'☀';};
  $('#menu-toggle').onclick=()=>{const nav=$('#top-nav');nav.classList.toggle('open');$('#menu-toggle').setAttribute('aria-expanded',nav.classList.contains('open'));};
  document.body.insertAdjacentHTML('beforeend',`<footer class="footer"><span>DSA Lab · Begin with C++ · Learn at your pace</span><span><a href="/resources.html">Study library</a></span></footer>`);
}

function renderHome() {
  const next=firstNext();
  const quizDone=countCppQuizzesPassed();
  const codeDone=cppProblems().filter(x=>state.progress.solved.includes(x.id)).length;
  $('#main').innerHTML=`<section class="hero simple-hero"><div><span class="eyebrow light">Start with C++ · no experience needed</span><h1>One small step<br>into <em>coding.</em></h1><p>Learn one idea, trace how it executes, push & verify your C++ directly in the lesson, and check yourself with mixed quizzes.</p><div class="hero-actions"><a class="btn primary" href="${lessonUrl(next.id)}">${state.progress.complete.length?'Continue lesson':'Start lesson 1'} →</a></div><div class="hero-note">Next: ${esc(next.title)} · Week ${next.week}, session ${next.session}</div></div><div class="hero-visual" aria-hidden="true"><div class="code-window"><div class="window-bar"><i></i><i></i><i></i><span>hello.cpp</span></div><pre><span class="kw">#include</span> &lt;iostream&gt;

<span class="kw">int</span> main() {
  std::cout &lt;&lt; <span class="str">"Hello, world!"</span>;
  <span class="kw">return</span> 0;
}</pre></div></div></section>
  <section class="card focus-card"><div><span class="eyebrow">Your C++ foundations</span><h2>${cppPercent()}% complete</h2><p>${state.progress.complete.filter(id=>id<=12).length} of 12 beginner lessons completed</p><div class="mini-bar"><span style="width:${cppPercent()}%"></span></div></div><div class="focus-stats"><span><strong>${quizDone}/12</strong> lesson quizzes passed</span><span><strong>${codeDone}/${cppProblems().length}</strong> C++ coding tasks verified</span></div></section>
  <div class="section-heading"><div><span class="eyebrow">Your next step</span><h2>${esc(next.title)}</h2><p>${esc(next.summary)}</p></div><a class="btn dark" href="${lessonUrl(next.id)}">Open lesson →</a></div>
  <div class="next-links"><a class="card next-link" href="/course.html"><strong>See C++ lessons</strong><span>Four weeks of beginner foundations →</span></a><a class="card next-link" href="${lessonUrl(next.id)}#verify-code"><strong>Push & verify code</strong><span>Verify right inside your current lesson →</span></a><a class="card next-link" href="/resources.html?file=tutorial%3A001%20Hello%20World.cpp"><strong>Read your C++ files</strong><span>Start with the first local example →</span></a></div>
  <details class="later-path card"><summary>What comes after C++?</summary><p>After C++ lesson 10, try your first LeetCode Easy. Finish all 12 foundation lessons before the DSA course. Python is an optional language path with its own small examples.</p><a href="/dsa.html">Explore DSA from zero →</a><br><a href="/python.html">Learn Python from zero →</a></details>`;
}

function renderCourse() {
  if (params.get('stage') === 'dsa' || /^#week-([5-9]|1[0-2])$/.test(location.hash)) {
    location.replace(`/dsa.html${location.hash}`);
    return;
  }
  const cppComplete = state.progress.complete.filter(id => id <= 12).length;
  const cppQuizDone = countCppQuizzesPassed();
  const cppCodeDone = cppProblems().filter(x => state.progress.solved.includes(x.id)).length;
  const nextCpp = lessons.find(x => x.id <= 12 && !state.progress.complete.includes(x.id));
  $('#main').innerHTML = `<div class="page-head"><div><span class="eyebrow">Learn C++ from zero</span><h1>Begin with C++.</h1><p>Four weeks, three short lessons each week. Read one idea, predict the example, write code, and check what you learned.</p></div><input class="search" id="course-search" type="search" placeholder="Find a C++ lesson" aria-label="Search C++ lessons"></div><div class="course-summary card"><div class="course-summary-left"><span class="eyebrow">C++ track progress</span><strong>${cppComplete}/12 lessons complete · ${cppQuizDone}/12 quizzes passed · ${cppCodeDone}/${cppProblems().length} tasks verified</strong><div class="mini-bar"><span style="width:${Math.round(cppComplete / 12 * 100)}%"></span></div></div>${nextCpp ? `<a class="btn dark small" href="${lessonUrl(nextCpp.id)}">Continue lesson ${nextCpp.id} →</a>` : `<a class="btn dark small" href="/dsa.html">Explore DSA →</a>`}</div><section class="card progress-card bridge"><span class="eyebrow">OOP focus</span><h2>Make objects that protect their own data.</h2><p>After variables, functions, and references, study <a href="${lessonUrl(10)}">classes and objects</a>. Work through encapsulation, constructors, composition, inheritance, and virtual functions. Then try the <a href="${problemUrl('bank-account')}">bank account</a>, <a href="${problemUrl('student-record')}">student record</a>, and <a href="${problemUrl('shape-areas')}">polymorphism</a> tasks.</p></section><details class="card progress-card course-videos"><summary><strong>Watch C++ lessons</strong><span>12 topic-matched videos, one per session</span></summary><div class="course-video-grid">${lessons.slice(0,12).map(item => `<a href="${esc(cppVideos[item.id].url)}" target="_blank" rel="noopener noreferrer"><span>${String(item.id).padStart(2,'0')}</span><strong>${esc(item.title)}</strong><small>${esc(cppVideos[item.id].creator)} ↗</small></a>`).join('')}</div></details><div id="course-weeks"></div><div class="card progress-card dsa-bridge"><span class="eyebrow">When you are ready</span><h2>Your first LeetCode Easy starts after lesson 10.</h2><p>Start with Add Two Integers. The separate DSA tab explains the platform, the first easy problems, and the full DSA path.</p><a class="btn dark small" href="/dsa.html">Open DSA from zero →</a></div>`;
  const paint = () => {
    const query = $('#course-search').value.trim().toLowerCase();
    $('#course-weeks').innerHTML = weeks.slice(0, 4).map((week, i) => {
      const group = lessons.filter(x => x.week === i + 1 && (x.title.toLowerCase().includes(query) || x.topic.toLowerCase().includes(query) || x.summary.toLowerCase().includes(query)));
      if (!group.length) return '';
      return `<section id="week-${i + 1}" class="card course-week"><div class="course-week-head"><div>${pill(week.stage, week.color)}<h3>Week ${String(i + 1).padStart(2, '0')} · ${esc(week.title)}</h3><p>${esc(week.description)}</p></div><span class="pill">${lessons.filter(x => x.week === i + 1 && state.progress.complete.includes(x.id)).length}/3 complete</span></div><ol class="lesson-list">${group.map(x => {
        const quiz = quizResultFor(x.id);
        const problem = state.problems.find(p => p.lesson === x.id);
        return `<li><a class="lesson-row" href="${lessonUrl(x.id)}"><span class="lesson-index">${String(x.id).padStart(2, '0')}</span><div><strong>${esc(x.title)}</strong><p>${esc(x.topic)} · ${esc(x.summary)}</p><div class="lesson-row-tags">${quiz ? pill(`Quiz ${quiz.score}/${quiz.total}`, quiz.passed ? 'done' : 'peach') : pill(`${(lessonQuizzes[x.id] || []).length} quiz Qs`)}${problem ? pill(state.progress.solved.includes(problem.id) ? 'Code verified ✓' : 'Code task', state.progress.solved.includes(problem.id) ? 'done' : '') : ''}</div></div><span class="row-tail">${state.progress.complete.includes(x.id) ? pill('Done', 'done') : '25 min'} <span aria-hidden="true">→</span></span></a></li>`;
      }).join('')}</ol></section>`;
    }).join('') || '<p>No C++ lessons match. Try another search.</p>';
  };
  $('#course-search').oninput = paint;
  paint();
  if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 50);
}

const externalStatusLabel = status => ({attempted:'Attempted','solved-with-help':'Solved with help','solved-independently':'Solved independently'})[status] || 'Not started';
const externalEntry = id => state.progress.externalPractice?.[id];
const externalSolved = entry => entry?.status?.startsWith('solved-');
function dueExternalProblems() {
  const now = Date.now();
  return externalProblemPath.filter(problem => {
    const due = externalEntry(problem.id)?.nextReviewAt;
    return due && Date.parse(due) <= now;
  }).sort((a, b) => Date.parse(externalEntry(a.id).nextReviewAt) - Date.parse(externalEntry(b.id).nextReviewAt));
}
function renderExternalCard(problem, index) {
  const entry = externalEntry(problem.id);
  const ready = state.progress.complete.includes(problem.after);
  const local = problem.local && state.problems.some(item => item.id === problem.local);
  const statusControls = state.user ? `<details class="external-track"><summary>Track your work · ${esc(externalStatusLabel(entry?.status))}</summary><div class="external-track-fields"><label>Status<select data-external-status><option value="">Not started</option><option value="attempted" ${entry?.status === 'attempted' ? 'selected' : ''}>Attempted</option><option value="solved-with-help" ${entry?.status === 'solved-with-help' ? 'selected' : ''}>Solved with help</option><option value="solved-independently" ${entry?.status === 'solved-independently' ? 'selected' : ''}>Solved independently</option></select></label><label>One pattern or mistake to remember<textarea data-external-note maxlength="600" rows="3">${esc(entry?.note || '')}</textarea></label><div class="editor-actions"><button type="button" class="btn outline small" data-external-save>Save progress</button>${externalSolved(entry) ? `<button type="button" class="btn ghost small" data-external-reviewed>Reconstructed from memory</button><button type="button" class="btn ghost small" data-external-retry>Need another try</button>` : ''}</div>${entry?.nextReviewAt ? `<p class="small">Review ${new Date(entry.nextReviewAt).toLocaleDateString()} · step ${entry.reviewStep + 1}/${externalReviewDays.length}</p>` : externalSolved(entry) ? '<p class="small">All scheduled reviews finished.</p>' : ''}</div></details>` : `<p class="small"><a href="${authLink()}">Sign in</a> to save an attempt, solution, and reflection.</p>`;
  return `<li class="dsa-easy-card external-card" id="external-${esc(problem.id)}" data-external-id="${esc(problem.id)}"><div class="dsa-easy-top"><span class="dsa-step">${String(index + 1).padStart(2,'0')}</span>${pill(problem.difficulty,problem.difficulty === 'Medium' ? 'violet' : 'mint')}<span class="small">${esc(problem.platform)} · after lesson ${problem.after}${ready ? ' · ready' : ''}</span></div><h3>${esc(problem.title)} <small>#${esc(problem.number)}</small></h3><p><strong>${esc(problem.pattern)}:</strong> ${esc(problem.why)}</p><p class="small"><strong>Before coding:</strong> ${esc(problem.prompt)}</p><div class="editor-actions"><a class="btn dark small" href="${esc(problem.url)}" target="_blank" rel="noopener noreferrer">Open on ${esc(problem.platform)} ↗</a>${local ? `<a class="btn outline small" href="${problemUrl(problem.local)}">Related local task →</a>` : `<a class="btn outline small" href="${lessonUrl(problem.after)}">Review lesson ${problem.after} →</a>`}</div>${statusControls}</li>`;
}

function refreshExternalCard(id) {
  const openStages = $$('details.external-stage[open]').map(stage => stage.dataset.stage);
  renderDSA();
  openStages.forEach(stageId => $(`details.external-stage[data-stage="${stageId}"]`)?.setAttribute('open', ''));
  const card = document.getElementById(`external-${id}`);
  card?.closest('details.external-stage')?.setAttribute('open', '');
  card?.querySelector('details.external-track')?.setAttribute('open', '');
  card?.scrollIntoView({block:'nearest'});
}

function bindExternalTracking() {
  $$('[data-external-id]').forEach(card => {
    const id = card.dataset.externalId;
    card.querySelector('[data-external-save]')?.addEventListener('click', async () => {
      const status = card.querySelector('[data-external-status]').value;
      if (!status) delete state.progress.externalPractice[id];
      else {
        const previous = externalEntry(id) || {};
        const entry = previous.status === status ? {...previous} : setExternalStatus(previous, status);
        entry.note = card.querySelector('[data-external-note]').value.trim();
        state.progress.externalPractice[id] = entry;
      }
      try { await saveProgress(); toast('External practice saved as self-reported progress.'); refreshExternalCard(id); }
      catch (error) { toast(error.message); }
    });
    card.querySelector('[data-external-reviewed]')?.addEventListener('click', async () => {
      state.progress.externalPractice[id] = advanceExternalReview(externalEntry(id));
      try { await saveProgress(); toast('Review saved. The next review is scheduled.'); refreshExternalCard(id); }
      catch (error) { toast(error.message); }
    });
    card.querySelector('[data-external-retry]')?.addEventListener('click', async () => {
      state.progress.externalPractice[id] = setExternalStatus(externalEntry(id), 'solved-with-help');
      try { await saveProgress(); toast('Another attempt is scheduled in two days.'); refreshExternalCard(id); }
      catch (error) { toast(error.message); }
    });
  });
}

function renderDSA() {
  const cppDone = state.progress.complete.filter(id => id <= 12).length;
  const dsaDone = state.progress.complete.filter(id => id > 12).length;
  const dsaSolved = state.problems.filter(p => p.lesson > 12 && state.progress.solved.includes(p.id)).length;
  const dsaTaskTotal = state.problems.filter(p => p.lesson > 12).length;
  const firstLesson = lessons.find(x => x.id > 12 && !state.progress.complete.includes(x.id)) || lessons.find(x => x.id === 13);
  const topicCards = dsaFoundations.map(([title, body]) => `<div><strong>${esc(title)}</strong><p>${esc(body)}</p></div>`).join('');
  const mathCards = dsaMath.map(([title, body]) => `<div><strong>${esc(title)}</strong><p>${esc(body)}</p></div>`).join('');
  const starterCards = dsaStarterTopics.map((topic, i) => `<article class="card dsa-starter-card"><div class="dsa-starter-top"><span class="dsa-step">${String(i + 1).padStart(2, '0')}</span><span class="small">${esc(topic.after)}</span></div><h3>${esc(topic.title)}</h3><p><strong>Look for:</strong> ${esc(topic.clue)}</p><div class="dsa-starter-trace"><strong>Trace it on paper</strong><p>${esc(topic.trace)}</p></div><details><summary>Quick check: ${esc(topic.tryThis)}</summary><p>${esc(topic.answer)}</p></details><p class="small dsa-starter-cost">${esc(topic.cost)}</p><a class="btn outline small" href="${lessonUrl(topic.lesson)}">Open lesson ${topic.lesson} →</a></article>`).join('');
  const nextExternal = externalProblemPath.find(problem => !externalSolved(externalEntry(problem.id)) && state.progress.complete.includes(problem.after)) || externalProblemPath.find(problem => !externalSolved(externalEntry(problem.id)));
  const externalDone = externalProblemPath.filter(problem => externalSolved(externalEntry(problem.id))).length;
  const externalGroups = externalStages.map((stage, stageIndex) => {
    const problems = externalProblemPath.filter(problem => problem.stage === stage.id);
    const done = problems.filter(problem => externalSolved(externalEntry(problem.id))).length;
    return `<details class="card external-stage" data-stage="${esc(stage.id)}" ${stageIndex === 0 ? 'open' : ''}><summary><strong>${esc(stage.title)}</strong><span>${done}/${problems.length} self-reported solved</span></summary><p>${esc(stage.description)}</p><ol class="dsa-easy-list">${problems.map(problem => renderExternalCard(problem, externalProblemPath.indexOf(problem))).join('')}</ol></details>`;
  }).join('');
  const roadmap = weeks.slice(4).map((week, offset) => {
    const weekNumber = offset + 5;
    const group = lessons.filter(x => x.week === weekNumber);
    const completed = group.filter(x => state.progress.complete.includes(x.id)).length;
    return `<details id="week-${weekNumber}" class="card dsa-week" ${offset === 0 ? 'open' : ''}><summary><span class="dsa-week-number">${String(weekNumber).padStart(2, '0')}</span><span><strong>${esc(week.title)}</strong><small>${esc(week.description)}</small></span><span class="pill">${completed}/3</span></summary><ol class="lesson-list">${group.map(x => `<li><a class="lesson-row" href="${lessonUrl(x.id)}"><span class="lesson-index">${x.id}</span><div><strong>${esc(x.title)}</strong><p>${esc(x.topic)} · ${esc(x.summary)}</p></div><span class="row-tail">${state.progress.complete.includes(x.id) ? 'Done ✓' : 'Open →'}</span></a></li>`).join('')}</ol></details>`;
  }).join('');
  $('#main').innerHTML = `<div class="dsa-hero"><span class="eyebrow light">A separate path for your next step</span><h1>DSA from zero.</h1><p>Learn how to choose a structure, derive an approach, explain its cost, and practise one pattern at a time.</p><div class="dsa-hero-actions"><a class="btn primary" href="#first-problem">Explore the practice ladder →</a><a class="btn outline" href="#roadmap">Explore 24 DSA lessons</a></div></div>
    <nav class="dsa-jump" aria-label="On this DSA page"><a href="#what-is-dsa">What is DSA?</a><a href="#when-to-start">When to start</a><a href="#first-problem">Practice ladder</a><a href="#starter-patterns">Four starter patterns</a><a href="#neetcode">NeetCode</a><a href="#roadmap">Course path</a></nav>
    <section id="when-to-start" class="card dsa-start"><div><span class="eyebrow">A clear starting point</span><h2>After ${leetCodeReadyAfter} C++ lessons, try LeetCode.</h2><p>Earlier condition and loop drills can be tried after their lessons. Your first LeetCode task is <a href="https://leetcode.com/problems/add-two-integers/" target="_blank" rel="noopener noreferrer"><strong>Easy #2235 · Add Two Integers</strong></a> after lesson 10. Finish all ${dsaReadyAfter} C++ foundation lessons before starting the DSA course at <a href="${lessonUrl(13)}">lesson 13</a>. The 12-week outline is a map, not a deadline.</p>${state.user ? `<p class="small">Your saved progress: ${cppDone}/12 C++ lessons · ${dsaDone}/24 DSA lessons · ${dsaSolved} DSA tasks verified · ${externalDone} outside problems self-reported solved.</p>` : ''}<div class="editor-actions"><a class="btn outline small" href="${lessonUrl(10)}">Review C++ lesson 10 →</a><a class="btn dark small" href="${lessonUrl(13)}">Start DSA lesson 13 →</a></div></div></section>
    <section id="what-is-dsa" class="card progress-card dsa-section"><span class="eyebrow">Start here · no prior algorithms</span><h2>What is DSA?</h2><p><strong>Data structures</strong> organize information. <strong>Algorithms</strong> are clear steps for solving a task with that information. Begin with a small example: to find 9 in an unsorted list, scan each item. If the list is sorted, binary search can repeatedly discard half. The method must fit what you know about the data.</p><div class="reasoning-grid">${topicCards}</div><div class="dsa-process"><strong>For every problem:</strong><span>1. Restate it</span><span>2. Trace a tiny case</span><span>3. Try a simple method</span><span>4. Find the useful rule</span><span>5. Check cost and edge cases</span><span>6. Code and explain</span></div></section>
    <section id="starter-patterns" class="dsa-section"><div class="section-heading"><div><span class="eyebrow">One pattern at a time</span><h2>Four DSA starter points.</h2><p>Start with binary search, then sliding window. Once you know what a graph is, learn BFS and DFS. Trace the tiny examples before opening a full lesson.</p></div></div><div class="dsa-starter-grid">${starterCards}</div></section>
    <section id="first-problem" class="dsa-section"><div class="section-heading"><div><span class="eyebrow">One problem after its prerequisite</span><h2>A 30-problem, self-paced ladder.</h2><p>These are linked practice checkpoints, not a completion quota. Open an earlier or later stage whenever useful. Outside submissions are recorded here only when you report them.</p></div></div><div class="card dsa-platform"><div><h3>What LeetCode’s C++ editor gives you</h3><p>Choose C++. The site supplies <code>class Solution</code> and a method signature. Write inside the method; you do not write <code>main()</code> there. CSES and Codeforces instead expect a complete program with input and output. Read examples and constraints before coding.</p></div><pre aria-label="LeetCode C++ template">class Solution {
public:
    int sum(int num1, int num2) {
        // Write the returned result here.
    }
};</pre></div><div class="card external-next"><span class="eyebrow">Next suggested checkpoint</span>${nextExternal ? `<h3><a href="#external-${esc(nextExternal.id)}">${esc(nextExternal.title)} →</a></h3><p>${esc(nextExternal.pattern)} · recommended after lesson ${nextExternal.after}. ${state.progress.complete.includes(nextExternal.after) ? 'Your prerequisite lesson is complete.' : `Begin with <a href="${lessonUrl(nextExternal.after)}">lesson ${nextExternal.after}</a> when ready.`}</p>` : '<h3>Every linked checkpoint is marked solved.</h3><p>Revisit an older pattern or try a mixed timed set.</p>'}<p class="small">${externalDone}/${externalProblemPath.length} self-reported solved · ${dueExternalProblems().length} reviews due</p></div>${externalGroups}</section>
    <section id="neetcode" class="card progress-card dsa-section"><span class="eyebrow">Pattern guide, not a checklist</span><h2>Where NeetCode fits.</h2><p>After <a href="${lessonUrl(15)}">lesson 15 on hashing</a>, try <a href="https://neetcode.io/problems/duplicate-integer/question?list=neetcode250" target="_blank" rel="noopener noreferrer">NeetCode’s Easy Contains Duplicate</a>. It is also LeetCode #217. NeetCode 250 can provide another explanation and more variations once a topic feels familiar.</p><p>Attempt first. If you stall, reveal the smallest useful hint, then close the explanation and rebuild the solution. Save a reflection and mark a review in this ladder; local graded tasks keep their own separate revisit queue.</p><div class="editor-actions"><a class="btn dark small" href="https://neetcode.io/practice/practice/neetcode250" target="_blank" rel="noopener noreferrer">Explore NeetCode 250 ↗</a><a class="btn outline small" href="https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively" target="_blank" rel="noopener noreferrer">How to use NeetCode ↗</a><a class="btn outline small" href="/progress.html">Your review queue →</a></div></section>
    <details class="card progress-card math-foundations dsa-section"><summary><strong>The small maths behind your first algorithms</strong><span>Open worked examples →</span></summary><div class="reasoning-grid">${mathCards}</div></details>
    <section class="card progress-card dsa-section"><span class="eyebrow">Keep these patterns in view</span><h2>The full DSA picture.</h2><div class="reasoning-grid"><div><strong>Core patterns</strong><p>Arrays, strings, hashing, two pointers, sliding windows, prefix sums, binary search, recursion, backtracking, greedy methods, and dynamic programming.</p></div><div><strong>Structures and graphs</strong><p>Stacks, queues, linked lists, trees, heaps, tries, BFS, DFS, topological order, shortest paths, and union-find. Later lessons introduce the placement and contest topics.</p></div></div><p class="small">Next Easy checkpoints from the earlier path: <a href="https://leetcode.com/problems/two-sum/" target="_blank" rel="noopener noreferrer">Two Sum</a> after lesson 15 and <a href="https://leetcode.com/problems/valid-parentheses/" target="_blank" rel="noopener noreferrer">Valid Parentheses</a> after lesson 22.</p></section>
    <section id="roadmap" class="dsa-section"><div class="section-heading"><div><span class="eyebrow">The existing course, in one place</span><h2>Eight weeks · 24 DSA lessons.</h2><p>Start with sorting and searching, then move through pointers, recursion, structures, graphs, dynamic programming, and contest basics. Each lesson has a derivation guide, trace, coding task, and quiz.</p></div><a class="btn outline" href="${lessonUrl(firstLesson.id)}">Continue lesson ${firstLesson.id} →</a></div><div class="card course-summary dsa-summary"><div class="course-summary-left"><span class="eyebrow">DSA progress</span><strong>${dsaDone}/24 lessons complete · ${dsaSolved}/${dsaTaskTotal} tasks verified</strong><div class="mini-bar"><span style="width:${Math.round(dsaDone / 24 * 100)}%"></span></div></div><a class="btn dark small" href="/practice.html">Open all graded problems →</a></div><div class="dsa-roadmap">${roadmap}</div></section>
    <section class="card progress-card dsa-section"><span class="eyebrow">Practice rhythm</span><h2>Build a pattern, not a streak.</h2><p>Retrieve the previous idea from memory; trace a small case; describe brute force and its cost; code after identifying repeated work. If you need help, stop at the smallest useful hint, then reconstruct from a blank editor. Record one mistake and revisit it later. Mix older patterns into your practice once they feel familiar. Use <a href="/mock.html">timed sets and mocks</a> occasionally.</p><div class="dsa-resource-links"><a href="https://leetcode.com/problemset/" target="_blank" rel="noopener noreferrer">LeetCode problemset ↗</a><a href="https://neetcode.io/" target="_blank" rel="noopener noreferrer">NeetCode patterns ↗</a><a href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet" target="_blank" rel="noopener noreferrer">Striver A2Z ↗</a><a href="https://www.youtube.com/watch?v=0IAPZzGSbME" target="_blank" rel="noopener noreferrer">Abdul Bari’s algorithm introduction ↗</a><a href="https://www.naukri.com/code360/problem-of-the-day" target="_blank" rel="noopener noreferrer">Code360 Problem of the Day ↗</a></div></section>`;
  bindExternalTracking();
  if (location.hash) setTimeout(() => { const target = $(location.hash); target?.closest('details.external-stage')?.setAttribute('open',''); target?.scrollIntoView(); }, 50);
}
function renderPython() {
  const lesson = pythonLessonById(params.get('lesson')) || pythonLessons[0];
  const completed = state.progress.pythonComplete || [];
  const isDone = completed.includes(lesson.id);
  const next = pythonLessons.find(item => item.id === lesson.id + 1);
  const stage = pythonStages.find(item => lesson.id >= item.first && lesson.id <= item.last);
  const stageLinks = pythonStages.map(item => `<a href="/python.html?lesson=${item.first}" class="python-stage-tab ${item.id === stage.id ? 'active' : ''}" ${item.id === stage.id ? 'aria-current="step"' : ''}><strong>${esc(item.short)}</strong><span>${completed.filter(id => id >= item.first && id <= item.last).length}/${item.last - item.first + 1}</span></a>`).join('');
  const lessonLinks = pythonStages.map(group => `<details class="python-stage-group" ${group.id === stage.id ? 'open' : ''}><summary><strong>${esc(group.title)}</strong><span>${completed.filter(id => id >= group.first && id <= group.last).length}/${group.last - group.first + 1}</span></summary>${pythonLessons.filter(item => item.id >= group.first && item.id <= group.last).map(item => `<a href="/python.html?lesson=${item.id}" class="python-lesson-link ${item.id === lesson.id ? 'active' : ''}" ${item.id === lesson.id ? 'aria-current="page"' : ''}><span class="python-lesson-num">${String(item.id).padStart(2, '0')}</span><span><strong>${esc(item.title)}</strong><small>${esc(item.topic)}</small></span><span aria-hidden="true">${completed.includes(item.id) ? '✓' : '→'}</span></a>`).join('')}</details>`).join('');
  const guided = lesson.runMode === 'guided';
  const video = pythonVideos[lesson.id];
  const setupHelp = (stage.id === 'data' || stage.id === 'web') ? `<details class="python-setup-help"><summary>First time using Python packages? Set up a project folder</summary><p>In a new folder on macOS or Linux, create and activate a virtual environment. Then run this lesson’s install command. On Windows, use <code>py -m venv .venv</code> and <code>.venv\\Scripts\\activate</code>.</p><pre>python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install --upgrade pip</pre></details>` : '';

  $('#main').innerHTML = `<div class="python-hero"><span class="eyebrow light">Optional language path · absolute beginner</span><h1>Learn Python, one idea at a time.</h1><p>Start with small programs. Spend extra time on objects, then choose data science for ML or web development when you are ready.</p><a class="btn primary" href="#python-lesson">Open the current lesson →</a></div>
    <div class="card python-progress"><div><span class="eyebrow">Your Python path</span><strong>${completed.length}/${pythonLessons.length} lessons complete · ${Math.round(completed.length / pythonLessons.length * 100)}%</strong><div class="mini-bar"><span style="width:${Math.round(completed.length / pythonLessons.length * 100)}%"></span></div></div><p>Python is optional. Your C++ and DSA progress stay separate.</p></div>
    <nav class="python-stage-tabs" aria-label="Python learning tracks">${stageLinks}</nav>
    <div class="python-layout"><nav class="card python-index" aria-label="Python lessons"><div class="python-index-head"><span class="eyebrow">Your learning steps</span><h2>Pick one lesson.</h2></div>${lessonLinks}</nav>
    <article id="python-lesson" class="python-content"><div class="python-stage-intro"><span class="eyebrow">${esc(stage.title)}</span><p>${esc(stage.description)}${stage.id === 'data' ? ' Inspired by the data science foundations in <a href="https://shala2020.github.io/" target="_blank" rel="noopener noreferrer">Shala 2020 ↗</a>; this path teaches the prerequisites first.' : ''}</p>${setupHelp}</div><div class="python-lesson-head"><span class="eyebrow">Lesson ${lesson.id} of ${pythonLessons.length} · ${esc(lesson.topic)}</span><h2>${esc(lesson.title)}</h2><p>${esc(lesson.idea)}</p></div>
      <section class="card python-card"><div class="python-card-head"><div><span class="eyebrow">${guided ? 'Guided project' : 'Runnable example'}</span><h3>Read it, then predict what appears.</h3></div>${pill(guided ? 'Run in your terminal' : 'Python 3', 'mint')}</div>${guided ? `<p class="python-setup">${esc(lesson.setup || 'Create a Python file and run it locally.')}</p><div class="python-command"><strong>File</strong><code>${esc(lesson.file || 'example.py')}</code>${lesson.command ? `<strong>Run</strong><code>${esc(lesson.command)}</code>` : ''}</div><div class="note-code-wrap"><pre class="note-code"><code>${esc(lesson.code)}</code></pre>${lesson.file === 'project walkthrough' ? '' : `<button type="button" class="note-copy" data-copy-text="${esc(lesson.code)}">Copy</button>`}</div><p class="small muted python-run-note">This example needs the indicated packages or web server. Follow the setup in your own terminal.</p>` : `<div class="editor-frame"><pre id="python-lines" class="editor-gutter" aria-hidden="true"></pre><textarea id="python-code" class="editor editor-with-gutter python-editor" spellcheck="false" aria-label="Python example code" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea></div><div id="python-editor-status" class="editor-status" aria-live="polite"></div><div class="field"><label for="python-input">Program input ${lesson.input ? '(sample included)' : '(optional)'}</label><textarea id="python-input" placeholder="Type the lines that input() should read, if any"></textarea></div><div class="editor-actions"><button type="button" id="python-run" class="btn dark">Run Python →</button><button type="button" id="python-reset" class="btn outline">Reset example</button></div><p class="small muted python-run-note">${state.capabilities.sandboxRunner ? 'Running code uses an isolated Python 3 sandbox and requires an account.' : 'Running code uses the local Python 3 interpreter and requires a local account.'} ⌘/Ctrl + Enter also runs it.</p><div id="python-run-result" class="result-panel" role="status" aria-live="polite"><p>Predict the output first, then run the example.</p></div>`}<details class="python-reveal"><summary>Reveal the starter output and explanation</summary><pre>${esc(lesson.output)}</pre><p>${esc(lesson.why)}</p></details></section>
      <details class="card python-card python-video"><summary><span>▶</span><strong>Watch a short explanation</strong><small>${esc(video.creator)}</small></summary><p>${esc(video.title)}. Pause at the example and try it yourself before continuing.</p><a class="btn outline small" href="${esc(video.url)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>${lesson.source ? `<a class="python-source" href="${esc(lesson.source)}" target="_blank" rel="noopener noreferrer">Read the source guide ↗</a>` : ''}</details>
      <section class="card python-card"><span class="eyebrow">Make it yours</span><h3>Change one thing.</h3><p>${esc(lesson.tryThis)}</p></section>
      <section class="card python-card"><span class="eyebrow">Quick check</span><h3>${esc(lesson.check)}</h3><div class="python-check-row"><input id="python-answer" aria-label="Your answer" autocomplete="off" placeholder="Type a short answer"><button type="button" id="python-check" class="btn outline">Check answer</button></div><p class="small muted">Hint: ${esc(lesson.hint)}</p><div id="python-check-result" role="status" aria-live="polite"></div><div class="python-finish"><button type="button" id="python-mark" class="btn dark" disabled>${isDone ? 'Completed ✓' : 'Mark lesson complete'}</button>${next ? `<a class="btn outline" href="/python.html?lesson=${next.id}">Next lesson →</a>` : `<a class="btn outline" href="/dsa.html">Explore DSA →</a>`}</div><p class="small muted">Check your answer to unlock completion. Sign in to save it to your account.</p></section>
      <div class="python-reference"><strong>Want another explanation?</strong> The <a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noopener noreferrer">official Python tutorial ↗</a> is a useful reference after these first steps.</div>
    </article></div>`;

  $$('.python-card [data-copy-text]').forEach(button => button.onclick = async () => { await navigator.clipboard.writeText(button.dataset.copyText); toast('Code copied.'); });
  if (!guided) {
  const code = $('#python-code'), input = $('#python-input');
  const codeKey = `dsa_python_code_${lesson.id}`, inputKey = `dsa_python_input_${lesson.id}`;
  code.value = localStorage.getItem(codeKey) ?? lesson.code;
  input.value = localStorage.getItem(inputKey) ?? (lesson.input || '');
  const paint = attachCodeEditor(code, {gutter:$('#python-lines'), status:$('#python-editor-status'), indentSize:4, indentAfter:':', onChange:value=>localStorage.setItem(codeKey,value), onRun:()=>$('#python-run').click()});
  input.oninput = () => localStorage.setItem(inputKey, input.value);
  $('#python-reset').onclick = () => {
    if (code.value !== lesson.code && !confirm('Replace your edited code with the starter example?')) return;
    localStorage.removeItem(codeKey); localStorage.removeItem(inputKey);
    code.value = lesson.code; input.value = lesson.input || '';
    $('#python-run-result').innerHTML = '<p>Starter example restored. Predict the output before running.</p>';
    paint(); code.focus();
  };
  $('#python-run').onclick = async () => {
    if (!state.user) return location.assign(authLink());
    const button = $('#python-run'); button.disabled = true; button.textContent = 'Running…';
    $('#python-run-result').innerHTML = '<p>Running your Python code…</p>';
    try {
      const result = await post('/api/python/run', {code:code.value, input:input.value});
      $('#python-run-result').innerHTML = `<div class="feedback ${result.ok ? 'good' : 'bad'}">${result.ok ? 'Program finished' : result.timedOut ? 'Time limit exceeded' : result.tooMuch ? 'Output limit exceeded' : 'Program stopped'}</div><div class="test-case"><strong>Output</strong><pre>${esc(result.stdout || '(no output)')}</pre>${result.stderr ? `<strong>Python message</strong><pre>${esc(result.stderr)}</pre>` : ''}</div>`;
    } catch (error) { $('#python-run-result').innerHTML = `<div class="feedback bad">${esc(error.message)}</div>`; }
    finally { button.disabled = false; button.textContent = 'Run Python →'; }
  };
  }
  $('#python-check').onclick = () => {
    const answer = $('#python-answer').value.trim().toLowerCase();
    const correct = answer === lesson.answer.toLowerCase();
    $('#python-check-result').innerHTML = `<div class="feedback ${correct ? 'good' : 'bad'}">${correct ? `Correct. ${esc(lesson.why)}` : 'Not yet. Read the example and try the hint.'}</div>`;
    if (correct && !isDone) $('#python-mark').disabled = false;
  };
  $('#python-answer').onkeydown = event => { if (event.key === 'Enter') { event.preventDefault(); $('#python-check').click(); } };
  $('#python-mark').onclick = async () => {
    if (!state.user) return location.assign(authLink());
    if (isDone) return;
    const button = $('#python-mark'); button.disabled = true;
    try { state.progress.pythonComplete = [...new Set([...(state.progress.pythonComplete || []), lesson.id])]; await saveProgress(); toast('Python lesson saved.'); renderPython(); }
    catch (error) { button.disabled = false; toast(error.message); }
  };
}

function renderGradeCasesHtml(result, sourceLabel='') {
  if (!result.compiled) {
    return `${sourceLabel?`<div class="verify-meta">${esc(sourceLabel)}</div>`:''}<div class="feedback bad">Compiler feedback</div><div class="test-case bad"><pre>${esc(result.error)}</pre></div>`;
  }
  const all = result.passed === result.total;
  return `${sourceLabel?`<div class="verify-meta">${esc(sourceLabel)}</div>`:''}<div class="feedback ${all?'good':'bad'}">${result.passed}/${result.total} tests passed. ${all?'Verified and saved!':'Inspect the failing case below and push again.'}</div>${result.cases.map((c,i)=>`<div class="test-case ${c.passed?'good':'bad'}"><strong>${c.passed?'✓':'×'} Test ${i+1}</strong><pre>Input: ${esc(c.input||'(empty)')}\nExpected: ${esc(c.expected)}\nYour output: ${esc(c.actual||'(empty)')}${c.error?`\n${esc(c.error)}`:''}</pre></div>`).join('')}`;
}

function renderLesson() {
  if (activeStream) { activeStream.close(); activeStream = null; }
  clearInterval(activeWatchTimer); activeWatchTimer = null;
  clearInterval(activePushTimer); activePushTimer = null;
  clearInterval(traceTimer); traceTimer = null;

  const lesson=lessonById(params.get('id')||1);
  if(!lesson){$('#main').innerHTML='<h1>Lesson not found</h1><a href="/course.html">Back to course</a>';return;}
  document.title=`${lesson.title} — DSA Lab`;
  const week=weeks[lesson.week-1], nearby=lessons.filter(x=>x.week===lesson.week), isDone=state.progress.complete.includes(lesson.id);
  const quizQuestions=lessonQuizzes[lesson.id]||[{type:'mcq',prompt:lesson.question,options:lesson.options,answer:lesson.answer,explanation:'Revisit the example and trace it once more.'}];
  const qCounts = {
    mcq: quizQuestions.filter(q => (q.type || 'mcq') === 'mcq').length,
    fib: quizQuestions.filter(q => q.type === 'fib').length,
    tf: quizQuestions.filter(q => q.type === 'tf').length
  };
  const savedQuiz = quizResultFor(lesson.id);
  const lessonExternal = externalProblemPath.filter(item => item.after === lesson.id);
  const problem = state.problems.find(p => p.lesson === lesson.id);
  const isCodeSolved = problem && state.progress.solved.includes(problem.id);
  const steps=traces[lesson.id]||lesson.code.split('\n').map((line,i)=>({line:i+1,action:line.trim()?`Read this line: ${line.trim()}`:'Pause before the next line.',vars:{},output:''}));

  const notesHtml = [...(lesson.teachingNotes || []), ...(lessonLearningBridges[lesson.id] ? [lessonLearningBridges[lesson.id]] : [])].map((note, idx) => {
    const h = note.heading.toLowerCase();
    const tone = /mistake|pitfall|trap|wrong|overflow|infinite/.test(h) ? 'pitfall' : (/why|matter|cheat|when|mindset|strategy/.test(h) ? 'insight' : '');
    return `<article class="note-card ${tone}"><div class="note-card-head"><span class="note-num">${String(idx+1).padStart(2,'0')}</span><h3>${esc(note.heading)}</h3></div><div class="note-body">${renderRichText(note.body)}</div></article>`;
  }).join('');
  const guide = dsaGuides[lesson.id];
  const companionHtml = lesson.id <= 12
    ? `<section class="card lesson-section" id="worked-examples"><span class="eyebrow">More C++ examples</span><h2>Predict, run, then change one thing.</h2><p>Try to predict the output before opening the explanation. Copy a complete example into the Playground when you want to experiment.</p><div class="companion-grid">${(cppExamples[lesson.id] || []).map(example => `<details class="companion-card"><summary><strong>${esc(example.title)}</strong><span>Predict: ${esc(example.predict)}</span></summary><div class="note-code-wrap"><pre class="note-code"><code>${esc(example.code)}</code></pre><button type="button" class="note-copy" data-copy-text="${esc(example.code)}">Copy</button></div><p>${esc(example.explain)}</p></details>`).join('')}</div></section>`
    : `<section class="card lesson-section" id="derive-approach"><span class="eyebrow">Reasoning lab · ${esc(guide.pattern)}</span><h2>Derive the approach.</h2><p>Before reading the answer, write down what the input means, try a tiny example, and describe a slow method.</p><div class="reasoning-grid"><div><strong>Recognize the clue</strong><p>${esc(guide.clue)}</p></div><div><strong>First attempt</strong><p>${esc(guide.brute)}</p></div><div><strong>Useful invariant or recurrence</strong><p>${esc(guide.derive)}</p></div><div><strong>Cost and edge cases</strong><p>${esc(guide.cost)} Check: ${esc(guide.edges)}</p></div></div></section>`;

  const codingHtml = problem ? `
    <div class="verify-head">
      <div>
        <div class="verify-title-row">${pill(problem.difficulty, problem.difficulty==='Medium'?'violet':'mint')}<h3>${esc(problem.title)}</h3></div>
        <p>${esc(problem.prompt)}</p>
      </div>
      <span class="pill ${isCodeSolved?'done':''}" id="code-status-pill">${isCodeSolved?'Verified ✓':`${problem.testCount} tests`}</span>
    </div>
    <div class="examples"><div class="example-box"><strong>Sample input</strong><pre>${esc(problem.input)}</pre></div><div class="example-box"><strong>Expected output</strong><pre>${esc(problem.output)}</pre></div></div>
    <div class="hints"><button class="btn outline small" id="reveal-hint" type="button">Reveal a hint (${problem.hints.length})</button><span class="small muted">Push code from your own editor, drop a .cpp file, or use the CLI — no page switching needed.</span></div>
    <ol class="hint-list" id="hint-list"></ol>
    ${state.user ? `
      <div class="push-tabs" role="tablist" aria-label="Code verification methods">
        <button type="button" class="push-tab active" data-mode="watch" role="tab" aria-selected="true">Workspace Auto-Verify</button>
        <button type="button" class="push-tab" data-mode="drop" role="tab" aria-selected="false">Drop .cpp File</button>
        <button type="button" class="push-tab" data-mode="cli" role="tab" aria-selected="false">Terminal / Git Push</button>
        <button type="button" class="push-tab" data-mode="inline" role="tab" aria-selected="false">Quick Inline Editor</button>
      </div>
      <div class="push-panel" id="panel-watch">
        <div class="watch-bar">
          <div class="watch-status"><span class="live-dot" id="watch-dot"></span><span id="watch-status-text">${state.capabilities.localWorkspace ? 'Connecting to local file watcher…' : (supportsFolderWatch() ? 'Connect a local solutions folder to auto-verify on save' : 'Folder auto-watch requires Chrome/Edge — use Drop .cpp, CLI Push, or Inline Editor')}</span></div>
          <code class="path-chip" id="solution-path-chip">${esc(problem.fileName || '')}</code>
        </div>
        <p class="small">${state.capabilities.localWorkspace ? `Write and save your solution in VS Code or any local editor at <code id="solution-rel-path">solutions/${esc(problem.fileName || '')}</code>. Every time you hit Save (<code>Cmd+S</code>), DSA Lab compiles and verifies it right here automatically.` : `Write and save your solution in VS Code or any local editor as <code>${esc(problem.fileName || '')}</code> inside your chosen solutions folder. Every time you hit Save (<code>Cmd+S</code>), DSA Lab compiles and verifies it automatically.`}</p>
        <div class="editor-actions">
          <button type="button" class="btn dark small" id="connect-watch-folder" hidden>Connect folder</button>
          <button type="button" class="btn dark small" id="init-local-file">${state.capabilities.localWorkspace ? 'Create starter file' : 'Create starter file in folder'}</button>
          <button type="button" class="btn outline small" id="verify-local-now" hidden>Verify file now</button>
          <button type="button" class="btn outline small" id="copy-local-path" data-copy-text="" ${state.capabilities.localWorkspace ? '' : 'hidden'}>Copy full path</button>
          <button type="button" class="btn ghost small" id="change-watch-folder" hidden>Change folder</button>
          <button type="button" class="btn ghost small" id="reset-local-file" hidden>Reset starter file</button>
        </div>
      </div>
      <div class="push-panel" id="panel-drop" hidden>
        <label class="dropzone" id="cpp-dropzone" for="cpp-file-input">
          <input type="file" id="cpp-file-input" accept=".cpp,.cc,.cxx,.c++,.txt" hidden>
          <strong>Drop your <code>.cpp</code> file here or click to choose</strong>
          <span>Verification starts immediately when you drop a file — no extra Submit button.</span>
        </label>
      </div>
      <div class="push-panel" id="panel-cli" hidden>
        <p class="small">Push from anywhere on your computer or from a Git hook. Your open lesson page updates live with test results.</p>
        <div class="cli-token-box">
          <div>
            <strong>1. Connect your CLI once</strong>
            <div class="cli-cmd-row"><code id="cli-auth-cmd">${getSavedPushToken() ? esc(cliAuthCommand(getSavedPushToken())) : 'Click "Generate token" to get your one-time setup command'}</code><button type="button" class="btn outline small" id="gen-push-token">${getSavedPushToken() ? 'Rotate token' : 'Generate token'}</button><button type="button" class="btn outline small" id="copy-auth-cmd" ${getSavedPushToken() ? '' : 'hidden'}>Copy</button></div>
          </div>
          <div>
            <strong>2. Push any C++ file to verify</strong>
            <div class="cli-cmd-row"><code id="cli-push-cmd">npm run push -- path/to/your_code.cpp ${esc(problem.id)}</code><button type="button" class="btn outline small" data-copy-text="npm run push -- path/to/your_code.cpp ${esc(problem.id)}">Copy</button></div>
          </div>
          <div>
            <strong>Optional: auto-verify on save from terminal or add to <code>.git/hooks/pre-push</code></strong>
            <div class="cli-cmd-row"><code>npm run push -- --watch path/to/your_code.cpp ${esc(problem.id)}</code><button type="button" class="btn outline small" data-copy-text="npm run push -- --watch path/to/your_code.cpp ${esc(problem.id)}">Copy</button></div>
          </div>
        </div>
      </div>
      <div class="push-panel" id="panel-inline" hidden>
        <div class="editor-head"><span class="small muted">Edit or paste C++17 directly on this lesson page</span><span class="pill">${problem.testCount} test cases</span></div>
        <textarea id="lesson-code-editor" class="editor lesson-editor" spellcheck="false" aria-label="C++ solution"></textarea>
        <div class="editor-actions">
          <button type="button" class="btn outline small" id="lesson-run-sample">Run sample</button>
          <button type="button" class="btn dark small" id="lesson-submit-code">Verify all tests →</button>
          <button type="button" class="btn ghost small" id="lesson-reset-code">Reset starter</button>
        </div>
      </div>
      <div id="lesson-code-result" class="result-panel" role="status"></div>
      <details class="pushed-preview" id="pushed-code-preview" hidden><summary>Inspect last verified code</summary><pre class="library-code" id="pushed-code-text"></pre></details>
    ` : `<div class="auth-inline-cta"><p>Sign in to enable live workspace auto-verification, <code>.cpp</code> file drop, CLI push, and saved progress.</p><a class="btn dark small" href="${authLink()}">Sign in to verify code →</a></div>`}
  ` : `<p>${esc(lesson.exercise)}</p><a class="btn outline" style="margin-top:18px" href="/playground.html">Open C++ playground →</a>`;

  $('#main').innerHTML=`<div class="breadcrumb"><a href="${lesson.id <= 12 ? '/course.html' : '/dsa.html'}">${lesson.id <= 12 ? 'Learn C++' : 'DSA'}</a><span>›</span><a href="${lesson.id <= 12 ? '/course.html' : '/dsa.html'}#week-${lesson.week}">Week ${lesson.week}</a><span>›</span>Session ${lesson.session}</div>
  <div class="lesson-layout">
    <div class="lesson-main">
      <div class="lesson-top">
        <span class="eyebrow">Week ${lesson.week} · Session ${lesson.session} · ${esc(lesson.topic)}</span>
        <h1>${esc(lesson.title)}</h1>
        <p>${esc(lesson.summary)}</p>
        <div class="lesson-meta">
          ${pill(week.stage,week.color)}
          ${pill('25 minute session')}
          ${pill(`${quizQuestions.length} mixed quiz Qs`)}
          ${isCodeSolved ? pill('Code verified ✓','done') : ''}
          ${isDone ? pill('Completed','done') : ''}
        </div>
      </div>

      <section class="card lesson-section"><span class="eyebrow">01 · Today’s plan</span><h2>Understand, trace, push, verify.</h2><p>Read the deep notes, step through the trace, push your C++ code right on this page, and finish with a mixed knowledge check.</p><div class="timeline"><div><strong>1. Deep Notes</strong><span>Mental model & pitfalls</span></div><div><strong>2. Trace Code</strong><span>Watch variables evolve</span></div><div><strong>3. Push & Verify</strong><span>Auto-test without switching tabs</span></div><div><strong>4. Mixed Quiz</strong><span>MCQ · Blanks · True/False</span></div></div></section>

      <section class="card lesson-section" id="study-notes"><span class="eyebrow">02 · Deep study notes</span><h2>The concept, clearly explained.</h2><div class="idea-box"><strong>Key idea:</strong> ${esc(lesson.idea)}</div><div class="notes-grid">${notesHtml}</div></section>

      ${companionHtml}
      ${lesson.id <= 12 ? `<details class="card lesson-section lesson-video" id="lesson-video"><summary><span class="eyebrow">Watch and retry</span><h2>${esc(cppVideos[lesson.id].title)}</h2><p>${esc(cppVideos[lesson.id].creator)} · Pause at an example, predict it, then write your own version.</p></summary><div class="editor-actions"><a class="btn dark small" href="${esc(cppVideos[lesson.id].url)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>${cppVideos[lesson.id].extra ? `<a class="btn outline small" href="${esc(cppVideos[lesson.id].extra.url)}" target="_blank" rel="noopener noreferrer">${esc(cppVideos[lesson.id].extra.title)} ↗</a>` : ''}</div></details>` : ''}

      <section class="card lesson-section" id="code-trace"><span class="eyebrow">03 · Walk it through</span><h2>Watch the code think.</h2><p>Step through execution line by line or hit Auto-play to observe how variables and output change.</p><div class="trace-panel"><div class="code-area"><div class="code-label"><span>C++ example</span><button type="button" class="note-copy" data-copy-text="${esc(lesson.code)}">Copy</button></div><div class="code-lines" id="trace-code"></div></div><div class="trace-side"><span class="eyebrow">Step <span id="step-count">1</span> / ${steps.length}</span><p id="step-action" style="margin-top:12px"></p><div class="trace-vars" id="trace-vars"></div><div class="trace-output" id="trace-output"></div></div></div><div class="trace-actions"><button class="btn outline small" id="trace-prev">← Previous</button><button class="btn dark small" id="trace-next">Next step →</button><button class="btn outline small" id="trace-play">▶ Auto-play</button><button class="btn ghost small" id="trace-reset">↺ Restart</button><span>Expected: ${esc(lesson.output)}</span></div></section>

      <section class="card lesson-section" id="verify-code"><span class="eyebrow">04 · Your turn — Push & verify inline</span><h2>Code in your editor, verify right here.</h2>${codingHtml}</section>

      <section class="card lesson-section" id="lesson-quiz"><div class="quiz-section-head"><div><span class="eyebrow">05 · Knowledge check</span><h2>Test what actually stuck.</h2><p>${quizQuestions.length} questions mixing ${qCounts.mcq} Multiple Choice, ${qCounts.fib} Fill-in-the-Blank, and ${qCounts.tf} True / False.</p></div>${savedQuiz ? pill(`Best: ${savedQuiz.score}/${savedQuiz.total}`, savedQuiz.passed ? 'done' : 'peach') : ''}</div><div id="quiz-questions-wrap">${quizQuestions.map((q, qi) => renderQuestionFieldset(q, qi, 'check')).join('')}</div><div class="editor-actions"><button class="btn dark" id="check-answer">Check all ${quizQuestions.length} answers</button><button class="btn outline" id="reset-quiz" type="button">Clear & retry</button></div><div id="quiz-feedback" role="status"></div></section>

      ${lessonExternal.length ? `<section class="card lesson-section"><span class="eyebrow">Optional outside practice</span><h2>Try these after this lesson.</h2><p>Attempt one at a time. Your outside status is self-reported; local code verification stays separate.</p><div class="external-lesson-links">${lessonExternal.map(item => `<a href="/dsa.html#external-${esc(item.id)}"><strong>${esc(item.title)}</strong><span>${esc(item.platform)} · ${esc(item.pattern)} · ${esc(externalStatusLabel(externalEntry(item.id)?.status))}</span></a>`).join('')}</div></section>` : ''}

      <section class="card lesson-section"><span class="eyebrow">Keep going</span><h2>Wrap up this session.</h2><p>Mark complete once the key idea makes sense, your code passes verification, and you pass at least 70% of the check.</p><div class="editor-actions"><button class="btn primary" id="mark-complete">${isDone?'Completed ✓':'Mark lesson complete'}</button>${lesson.id<36?`<a class="btn outline" href="${lessonUrl(lesson.id+1)}">Next lesson →</a>`:'<a class="btn outline" href="/course.html">Return to course</a>'}</div></section>
    </div>

    <aside class="lesson-side">
      <div class="card side-card"><span class="eyebrow">On this page</span><h3>Session checklist</h3>
        <a href="#study-notes"><span>02 · Study notes</span><span>→</span></a>
        <a href="${lesson.id <= 12 ? '#worked-examples' : '#derive-approach'}"><span>${lesson.id <= 12 ? 'More examples' : 'Derive approach'}</span><span>→</span></a>
        ${lesson.id <= 12 ? '<a href="#lesson-video"><span>Watch a video</span><span>→</span></a>' : ''}
        <a href="#code-trace"><span>03 · Code trace</span><span>→</span></a>
        <a href="#verify-code"><span>04 · Code verification</span><span id="side-code-badge">${isCodeSolved?'✓':'→'}</span></a>
        <a href="#lesson-quiz"><span>05 · Quiz (${quizQuestions.length} Qs)</span><span id="side-quiz-badge">${savedQuiz?.passed?'✓':'→'}</span></a>
      </div>
      <div class="card side-card"><span class="eyebrow">Week ${lesson.week}</span><h3>${esc(week.title)}</h3>${nearby.map(x=>`<a class="${x.id===lesson.id?'active':''}" href="${lessonUrl(x.id)}"><span>${x.session}. ${esc(x.title)}</span><span>${state.progress.complete.includes(x.id)?'✓':'→'}</span></a>`).join('')}<div class="side-progress"><span style="width:${nearby.filter(x=>state.progress.complete.includes(x.id)).length/3*100}%"></span></div><p class="small">${nearby.filter(x=>state.progress.complete.includes(x.id)).length} of 3 complete</p></div>
      <div class="card side-card"><h3>Need another angle?</h3><p class="small">Read the ordered local C++ library files or outside references.</p><a href="/resources.html">Explore resources →</a></div>
    </aside>
  </div>`;

  copyButtonsInit($('#main'));

  // 1. Trace step controls + auto-play
  let at=0;const lines=lesson.code.split('\n');
  function paintStep(){
    const step=steps[at];
    $('#trace-code').innerHTML=lines.map((line,i)=>`<div class="code-line ${i+1===step.line?'active':''}"><span class="line-no">${i+1}</span><span>${esc(line)||' '}</span></div>`).join('');
    $('#step-count').textContent=String(at+1);
    $('#step-action').textContent=step.action;
    $('#trace-vars').innerHTML=Object.entries(step.vars||{}).map(([k,v])=>`<span class="trace-var">${esc(k)} = ${esc(v)}</span>`).join('');
    $('#trace-output').textContent=step.output?`Output: ${step.output}`:'';
    $('#trace-prev').disabled=at===0;
    $('#trace-next').disabled=at===steps.length-1;
  }
  function stopAutoPlay() {
    clearInterval(traceTimer); traceTimer = null;
    const btn = $('#trace-play'); if (btn) btn.textContent = '▶ Auto-play';
  }
  $('#trace-prev').onclick=()=>{stopAutoPlay();at=Math.max(0,at-1);paintStep();};
  $('#trace-next').onclick=()=>{stopAutoPlay();at=Math.min(steps.length-1,at+1);paintStep();};
  $('#trace-reset').onclick=()=>{stopAutoPlay();at=0;paintStep();};
  $('#trace-play').onclick=()=>{
    if (traceTimer) { stopAutoPlay(); return; }
    if (at >= steps.length - 1) at = 0;
    paintStep();
    $('#trace-play').textContent = '⏸ Pause';
    traceTimer = setInterval(() => {
      if (at >= steps.length - 1) { stopAutoPlay(); return; }
      at++; paintStep();
    }, 1500);
  };
  paintStep();

  // 2. Inline Push & Verify Coding setup
  if (problem) {
    let visibleHints = 0;
    $('#reveal-hint').onclick = () => {
      if (visibleHints < problem.hints.length) {
        visibleHints++;
        $('#hint-list').innerHTML = problem.hints.slice(0, visibleHints).map(h => `<li>${esc(h)}</li>`).join('');
        $('#reveal-hint').textContent = visibleHints < problem.hints.length ? `Reveal next hint (${problem.hints.length - visibleHints} left)` : 'All hints visible';
      } else toast('All hints are visible.');
    };

    if (state.user) {
      const tabs = $$('.push-tab');
      const panels = { watch: $('#panel-watch'), drop: $('#panel-drop'), cli: $('#panel-cli'), inline: $('#panel-inline') };
      tabs.forEach(tab => {
        tab.onclick = () => {
          tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
          tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
          Object.entries(panels).forEach(([k, el]) => { if (el) el.hidden = k !== tab.dataset.mode; });
        };
      });

      const draftKey = `dsa_draft_${problem.id}`;
      const editor = $('#lesson-code-editor');
      editor.value = localStorage.getItem(draftKey) || problem.starter;
      editor.oninput = () => localStorage.setItem(draftKey, editor.value);

      function showVerificationResult(result, sourceLabel, pushedCode) {
        const resultPanel = $('#lesson-code-result');
        resultPanel.innerHTML = renderGradeCasesHtml(result, sourceLabel);
        if (pushedCode) {
          $('#pushed-code-text').textContent = pushedCode;
          $('#pushed-code-preview').hidden = false;
          editor.value = pushedCode;
          localStorage.setItem(draftKey, pushedCode);
        }
        if (result.progress) state.progress = result.progress;
        const solvedNow = state.progress.solved.includes(problem.id);
        const pillEl = $('#code-status-pill');
        if (pillEl) {
          pillEl.textContent = solvedNow ? 'Verified ✓' : `${result.passed ?? 0}/${result.total ?? problem.testCount} passed`;
          pillEl.className = `pill ${solvedNow ? 'done' : ''}`;
        }
        const sideBadge = $('#side-code-badge');
        if (sideBadge) sideBadge.textContent = solvedNow ? '✓' : '→';
      }

      // Workspace file watcher (local server SSE or browser File System Access API) + live push sync
      function updateWatchStatus(info) {
        const dot = $('#watch-dot');
        const txt = $('#watch-status-text');
        const connectBtn = $('#connect-watch-folder');
        const initBtn = $('#init-local-file');
        const verifyBtn = $('#verify-local-now');
        const changeBtn = $('#change-watch-folder');
        const resetBtn = $('#reset-local-file');
        const copyBtn = $('#copy-local-path');
        if (copyBtn && info.absolutePath) copyBtn.dataset.copyText = info.absolutePath;
        if (connectBtn) connectBtn.hidden = !info.needsConnect;
        if (changeBtn) changeBtn.hidden = !info.hasFolder;
        if (info.unsupported) {
          dot?.classList.remove('live');
          if (txt) txt.textContent = 'Browser folder watching requires Chrome or Edge — use Drop .cpp, CLI Push, or Inline Editor.';
          if (initBtn) initBtn.hidden = true;
          if (verifyBtn) verifyBtn.hidden = true;
          if (resetBtn) resetBtn.hidden = true;
          return;
        }
        if (info.needsConnect) {
          dot?.classList.remove('live');
          if (txt) txt.textContent = info.reconnectLabel || `Select your local solutions folder to watch ${problem.fileName}`;
          if (connectBtn) connectBtn.textContent = info.reconnectLabel ? 'Resume watching folder' : 'Connect solutions folder';
          if (initBtn) initBtn.hidden = true;
          if (verifyBtn) verifyBtn.hidden = true;
          if (resetBtn) resetBtn.hidden = true;
          return;
        }
        if (info.exists) {
          dot?.classList.add('live');
          if (txt) txt.textContent = `Watching ${info.relativePath} — save in your editor to auto-verify`;
          if (initBtn) initBtn.hidden = true;
          if (verifyBtn) verifyBtn.hidden = false;
          if (resetBtn) resetBtn.hidden = false;
        } else {
          dot?.classList.remove('live');
          if (txt) txt.textContent = `Create ${info.relativePath} once, then edit and save in your own IDE`;
          if (initBtn) initBtn.hidden = false;
          if (verifyBtn) verifyBtn.hidden = true;
          if (resetBtn) resetBtn.hidden = true;
        }
      }

      function handleVerifiedPushPayload(data) {
        const src = data.source === 'push' ? 'Pushed via CLI' : data.source === 'sync' ? 'Synced from local file' : 'Auto-verified on save';
        const stamp = data.timestamp ? ` · ${new Date(data.timestamp).toLocaleTimeString()}` : '';
        showVerificationResult(data, `${src} (${data.filename})${stamp}`, data.code);
        if (state.capabilities.localWorkspace) {
          updateWatchStatus({ exists: true, relativePath: `solutions/${problem.fileName}` });
        }
        if (data.compiled && data.passed === data.total) toast(`✓ ${problem.title}: all ${data.total} tests passed!`);
        else if (!data.compiled) toast('Compile error — check feedback below.');
        else toast(`${data.passed}/${data.total} tests passed.`);
      }

      if (state.capabilities.localWorkspace) {
        const streamUrl = `/api/solutions/stream?problemId=${encodeURIComponent(problem.id)}`;
        activeStream = new EventSource(streamUrl);
        activeStream.addEventListener('status', e => {
          try { updateWatchStatus(JSON.parse(e.data)); } catch {}
        });
        activeStream.addEventListener('verifying', e => {
          try {
            const d = JSON.parse(e.data);
            $('#watch-status-text').textContent = `Compiling & verifying ${d.filename}…`;
          } catch {}
        });
        activeStream.addEventListener('verified', e => {
          try { handleVerifiedPushPayload(JSON.parse(e.data)); } catch {}
        });
        activeStream.onerror = () => {
          const dot = $('#watch-dot');
          const txt = $('#watch-status-text');
          dot?.classList.remove('live');
          if (txt && state.user) txt.textContent = 'Watcher reconnecting…';
        };

        $('#init-local-file').onclick = async () => {
          try {
            const info = await post('/api/solutions/init', { problemId: problem.id, overwrite: false });
            updateWatchStatus(info);
            if (info.text) { editor.value = info.text; localStorage.setItem(draftKey, info.text); }
            toast(`Ready: ${info.relativePath}. Open it in your editor and save to verify!`);
          } catch (err) { toast(err.message); }
        };
        $('#verify-local-now').onclick = async () => {
          const btn = $('#verify-local-now');
          btn.disabled = true; btn.textContent = 'Verifying…';
          try {
            const data = await post('/api/solutions/verify', { problemId: problem.id });
            showVerificationResult(data, `Verified ${data.filename}`, data.code);
          } catch (err) { toast(err.message); }
          finally { btn.disabled = false; btn.textContent = 'Verify file now'; }
        };
        $('#reset-local-file').onclick = async () => {
          if (!confirm(`Overwrite ${problem.fileName} with the starter template?`)) return;
          try {
            const info = await post('/api/solutions/init', { problemId: problem.id, overwrite: true });
            if (info.text) { editor.value = info.text; localStorage.setItem(draftKey, info.text); }
            toast('Local starter file restored.');
          } catch (err) { toast(err.message); }
        };
      } else {
        // Remote/Vercel mode: poll for CLI push updates while the tab is open & visible
        let lastPushSeenMs = Date.now();
        let pushPolling = false;
        activePushTimer = setInterval(async () => {
          if (pushPolling || document.visibilityState !== 'visible' || !state.user) return;
          pushPolling = true;
          try {
            const res = await request(`/api/push/latest?problemId=${encodeURIComponent(problem.id)}&since=${lastPushSeenMs}`);
            if (res.event && res.event.updatedAtMs > lastPushSeenMs) {
              lastPushSeenMs = res.event.updatedAtMs;
              handleVerifiedPushPayload(res.event.payload);
            }
          } catch {}
          finally { pushPolling = false; }
        }, 2500);

        if (!supportsFolderWatch()) {
          updateWatchStatus({ unsupported: true });
        } else {
          let dirHandle = null;
          let lastHash = null;
          let lastModified = 0;
          let lastExists = false;
          let verifying = false;

          const relPath = () => `${dirHandle?.name || 'solutions'}/${problem.fileName}`;

          async function pollBrowserFolder() {
            if (!dirHandle || verifying || document.visibilityState !== 'visible') return;
            const perm = await checkDirPermission(dirHandle, false);
            if (perm !== 'granted') {
              clearInterval(activeWatchTimer); activeWatchTimer = null;
              updateWatchStatus({ needsConnect: true, hasFolder: true, reconnectLabel: `Click "Resume watching folder" to watch ${relPath()}` });
              return;
            }
            const snap = await readSolutionFile(dirHandle, problem.fileName);
            if (snap.exists !== lastExists) {
              lastExists = snap.exists;
              updateWatchStatus({ exists: snap.exists, hasFolder: true, relativePath: relPath() });
            }
            if (!snap.exists || !snap.text.trim()) return;
            if (snap.lastModified === lastModified) return;
            lastModified = snap.lastModified;
            const hash = await sha256Hex(snap.text);
            if (hash === lastHash) return;
            lastHash = hash;
            verifying = true;
            $('#watch-status-text').textContent = `Compiling & verifying ${problem.fileName}…`;
            try {
              const graded = await post('/api/grade', { problemId: problem.id, code: snap.text, autoSave: true });
              handleVerifiedPushPayload({ ...graded, code: snap.text, filename: problem.fileName, source: 'watch', timestamp: new Date().toISOString() });
              updateWatchStatus({ exists: true, hasFolder: true, relativePath: relPath() });
            } catch (err) {
              showVerificationResult({ compiled: false, error: err.message || 'Verification failed.' }, `Auto-verify (${problem.fileName})`, snap.text);
              updateWatchStatus({ exists: true, hasFolder: true, relativePath: relPath() });
            } finally {
              verifying = false;
            }
          }

          async function startFolderWatch(handle) {
            dirHandle = handle;
            clearInterval(activeWatchTimer);
            const snap = await readSolutionFile(dirHandle, problem.fileName);
            lastExists = snap.exists;
            lastModified = snap.lastModified;
            lastHash = snap.exists && snap.text.trim() ? await sha256Hex(snap.text) : null;
            updateWatchStatus({ exists: snap.exists, hasFolder: true, relativePath: relPath() });
            activeWatchTimer = setInterval(pollBrowserFolder, 800);
          }

          (async () => {
            const saved = await loadSavedDirHandle();
            if (saved) {
              const perm = await checkDirPermission(saved, false);
              if (perm === 'granted') {
                await startFolderWatch(saved);
              } else {
                dirHandle = saved;
                updateWatchStatus({ needsConnect: true, hasFolder: true, reconnectLabel: `Resume watching ${saved.name}/${problem.fileName}` });
              }
            } else {
              updateWatchStatus({ needsConnect: true, hasFolder: false });
            }
          })().catch(() => updateWatchStatus({ needsConnect: true, hasFolder: false }));

          $('#connect-watch-folder').onclick = async () => {
            try {
              if (dirHandle) {
                const perm = await checkDirPermission(dirHandle, true);
                if (perm === 'granted') { await startFolderWatch(dirHandle); return; }
              }
              const picked = await pickSolutionsDirectory();
              await startFolderWatch(picked);
            } catch (err) {
              if (err?.name !== 'AbortError') toast(err.message || 'Could not open folder.');
            }
          };

          $('#change-watch-folder').onclick = async () => {
            try {
              const picked = await pickSolutionsDirectory();
              await startFolderWatch(picked);
            } catch (err) {
              if (err?.name !== 'AbortError') toast(err.message || 'Could not change folder.');
            }
          };

          $('#init-local-file').onclick = async () => {
            try {
              if (!dirHandle) dirHandle = await pickSolutionsDirectory();
              const perm = await checkDirPermission(dirHandle, true);
              if (perm !== 'granted') return toast('Folder write permission is required.');
              const existing = await readSolutionFile(dirHandle, problem.fileName);
              const text = existing.exists ? existing.text : starterContentFor(problem);
              if (!existing.exists) await writeSolutionFile(dirHandle, problem.fileName, text);
              await startFolderWatch(dirHandle);
              if (text) { editor.value = text; localStorage.setItem(draftKey, text); }
              toast(`Ready: ${relPath()}. Open it in your editor and save to verify!`);
            } catch (err) {
              if (err?.name !== 'AbortError') toast(err.message || 'Could not create starter file.');
            }
          };

          $('#verify-local-now').onclick = async () => {
            if (!dirHandle) return;
            const btn = $('#verify-local-now');
            btn.disabled = true; btn.textContent = 'Verifying…';
            try {
              const snap = await readSolutionFile(dirHandle, problem.fileName);
              if (!snap.exists) return toast(`File ${problem.fileName} not found in folder.`);
              const data = await post('/api/grade', { problemId: problem.id, code: snap.text, autoSave: true });
              lastModified = snap.lastModified;
              lastHash = await sha256Hex(snap.text);
              showVerificationResult(data, `Verified ${problem.fileName}`, snap.text);
            } catch (err) { toast(err.message); }
            finally { btn.disabled = false; btn.textContent = 'Verify file now'; }
          };

          $('#reset-local-file').onclick = async () => {
            if (!dirHandle || !confirm(`Overwrite ${problem.fileName} with the starter template?`)) return;
            try {
              const text = starterContentFor(problem);
              await writeSolutionFile(dirHandle, problem.fileName, text);
              await startFolderWatch(dirHandle);
              editor.value = text; localStorage.setItem(draftKey, text);
              toast('Starter file restored.');
            } catch (err) { toast(err.message); }
          };
        }
      }

      // Drag & Drop / File Upload auto-verify
      async function verifyUploadedFile(file) {
        if (!file) return;
        const code = await file.text();
        if (!code.trim()) return toast('That file appears empty.');
        $('#lesson-code-result').innerHTML = '<div class="feedback">Compiling & verifying ' + esc(file.name) + '…</div>';
        try {
          const result = await post('/api/grade', { problemId: problem.id, code, autoSave: true });
          showVerificationResult(result, `Uploaded ${file.name} · ${new Date().toLocaleTimeString()}`, code);
          if (result.compiled && result.passed === result.total) toast(`✓ ${file.name}: ${result.passed}/${result.total} passed!`);
        } catch (err) { toast(err.message); }
      }
      const dropzone = $('#cpp-dropzone');
      const fileInput = $('#cpp-file-input');
      fileInput.onchange = () => { if (fileInput.files?.[0]) verifyUploadedFile(fileInput.files[0]); fileInput.value = ''; };
      dropzone.ondragover = e => { e.preventDefault(); dropzone.classList.add('dragover'); };
      dropzone.ondragleave = () => dropzone.classList.remove('dragover');
      dropzone.ondrop = e => {
        e.preventDefault(); dropzone.classList.remove('dragover');
        const file = e.dataTransfer?.files?.[0];
        if (file) verifyUploadedFile(file);
      };

      // CLI Push token generation
      $('#gen-push-token').onclick = async () => {
        try {
          const res = await post('/api/push-token', {});
          localStorage.setItem(pushTokenKey(), res.token);
          const cmd = cliAuthCommand(res.token);
          $('#cli-auth-cmd').textContent = cmd;
          $('#gen-push-token').textContent = 'Rotate token';
          const copyAuthBtn = $('#copy-auth-cmd');
          copyAuthBtn.hidden = false;
          copyAuthBtn.dataset.copyText = cmd;
          copyButtonsInit($('#panel-cli'));
          toast('CLI push token generated! Run the auth command once in your terminal.');
        } catch (err) { toast(err.message); }
      };
      if (getSavedPushToken()) {
        $('#copy-auth-cmd').dataset.copyText = cliAuthCommand(getSavedPushToken());
        copyButtonsInit($('#panel-cli'));
      }

      // Inline Editor buttons
      async function runInline(grade) {
        const btn = grade ? $('#lesson-submit-code') : $('#lesson-run-sample');
        btn.disabled = true; btn.textContent = grade ? 'Verifying…' : 'Running…';
        try {
          if (grade) {
            const result = await post('/api/grade', { problemId: problem.id, code: editor.value, autoSave: true });
            showVerificationResult(result, `Inline verify · ${new Date().toLocaleTimeString()}`, editor.value);
          } else {
            const result = await post('/api/run', { code: editor.value, input: problem.input });
            $('#lesson-code-result').innerHTML = result.compiled
              ? `<div class="feedback ${result.ok?'good':'bad'}">${result.ok?'Sample run finished':'Program exited with non-zero status'}</div><div class="test-case"><strong>Output</strong><pre>${esc(result.stdout||'(no output)')}</pre>${result.stderr?`<pre>${esc(result.stderr)}</pre>`:''}</div>`
              : `<div class="feedback bad">Compiler feedback</div><div class="test-case bad"><pre>${esc(result.error)}</pre></div>`;
          }
        } catch (err) { toast(err.message); }
        finally { btn.disabled = false; btn.textContent = grade ? 'Verify all tests →' : 'Run sample'; }
      }
      $('#lesson-run-sample').onclick = () => runInline(false);
      $('#lesson-submit-code').onclick = () => runInline(true);
      $('#lesson-reset-code').onclick = () => {
        editor.value = problem.starter;
        localStorage.setItem(draftKey, editor.value);
        $('#lesson-code-result').innerHTML = '';
        toast('Starter code restored.');
      };
    }
  }

  // 3. Mixed Quiz controls
  $$('.fib-hint-btn').forEach(btn => {
    btn.onclick = () => {
      const target = document.getElementById(btn.dataset.hintTarget);
      if (target) { target.hidden = !target.hidden; btn.textContent = target.hidden ? 'Show hint' : 'Hide hint'; }
    };
  });
  $('#reset-quiz').onclick = () => {
    $$('#quiz-questions-wrap input[type="radio"]').forEach(r => { r.checked = false; });
    $$('#quiz-questions-wrap input[type="text"]').forEach(t => { t.value = ''; });
    $$('#quiz-questions-wrap .quiz-question').forEach(fs => fs.classList.remove('is-correct', 'is-wrong'));
    $$('#quiz-questions-wrap .q-inline-feedback').forEach(el => { el.innerHTML = ''; });
    $('#quiz-feedback').innerHTML = '';
  };
  $('#check-answer').onclick = async () => {
    const answers = collectQuestionAnswers(quizQuestions, 'check');
    if (answers.some(x => x === undefined || String(x).trim() === '')) return toast('Answer every question first (including fill-in-the-blank boxes).');
    const results = gradeQuiz(quizQuestions, answers);
    const score = results.filter(x => x.correct).length;
    const total = quizQuestions.length;
    const pct = Math.round(score / total * 100);
    const passed = score >= Math.ceil(total * 0.7);

    applyQuestionFeedback(quizQuestions, results, 'check');
    $('#quiz-feedback').innerHTML = `<div class="feedback ${passed?'good':'bad'}">Score: ${score}/${total} (${pct}%) — ${passed ? 'Nice work! Quiz passed.' : 'Review the highlighted questions above and retry.'}</div>`;

    if (state.user) {
      const prev = quizResultFor(lesson.id);
      const prevPct = prev ? prev.score / prev.total : -1;
      if (score / total >= prevPct || prev?.legacy) {
        state.progress.quizScores[lesson.id] = { score, total };
      }
      for (const r of results) if (!r.correct) state.progress.quizMisses[lesson.topic] = (state.progress.quizMisses[lesson.topic] || 0) + 1;
      await saveProgress();
      const sideQuizBadge = $('#side-quiz-badge');
      if (sideQuizBadge && passed) sideQuizBadge.textContent = '✓';
    } else toast('Sign in to save quiz progress.');
  };

  $('#mark-complete').onclick=async()=>{if(!state.user)return location.assign(authLink());if(!state.progress.complete.includes(lesson.id)){state.progress.complete.push(lesson.id);await saveProgress();toast('Lesson saved to your progress.');$('#mark-complete').textContent='Completed ✓';}else toast('Already completed.');};
}

async function saveProgress(){if(!state.user)return;const data=await post('/api/progress',{progress:state.progress});state.progress=data.progress;}

function problemList(selected) {
  const link=p=>`<a class="problem-link ${p.id===selected?'active':''}" href="${problemUrl(p.id)}"><strong>${esc(p.title)} ${state.progress.solved.includes(p.id)?'✓':''}</strong><span>Lesson ${p.lesson} · ${esc(p.topic)} · ${esc(p.difficulty)}</span></a>`;
  const groups=[['First patterns',13,18],['Recursion and structures',19,24],['Graphs and search',25,27],['DP and mixed practice',28,36]];
  const dsa=groups.map(([title,first,last])=>{const items=state.problems.filter(p=>p.lesson>=first&&p.lesson<=last).sort((a,b)=>a.lesson-b.lesson);return `<details class="problem-later" ${items.some(p=>p.id===selected)?'open':''}><summary>${title} · ${items.length} tasks</summary>${items.map(link).join('')}</details>`;}).join('');
  return `<div class="problem-group-label">C++ foundations</div>${state.problems.filter(p=>p.lesson<=12&&p.topic!=='OOP').map(link).join('')}<details class="problem-later" ${state.problems.some(p=>p.id===selected&&p.topic==='OOP')?'open':''}><summary>OOP practice · ${state.problems.filter(p=>p.topic==='OOP').length} tasks</summary>${state.problems.filter(p=>p.topic==='OOP').map(link).join('')}</details><div class="problem-group-label">DSA, when ready</div>${dsa}`;
}

function renderPractice() {
  const selected=state.problems.find(p=>p.id===params.get('id'))||state.problems[0];if(!selected){$('#main').innerHTML='<p>Practice tasks are loading.</p>';return;}
  document.title=`${selected.title} — DSA Lab`;
  const guide=problemGuides[selected.id]||dsaGuides[selected.lesson];
  const planningHtml=`<div class="problem-reasoning"><strong>Before you code</strong><ol><li>Restate the input and output in your own words.</li><li>Work through the sample and one edge case by hand.</li><li>Describe a simple method, then look for repeated work or a useful rule.</li><li>Estimate time and space, then implement and test.</li></ol>${guide?`<details><summary>Compare a possible approach after trying</summary><p><strong>Pattern:</strong> ${esc(guide.pattern)} · ${esc(guide.clue)}</p><p><strong>From brute force:</strong> ${esc(guide.brute)}</p><p><strong>Derivation:</strong> ${esc(guide.derive)}</p><p><strong>Cost:</strong> ${esc(guide.cost)}</p><p><strong>Check:</strong> ${esc(guide.edges)}</p></details>`:''}<div class="reflection-box"><label for="problem-reflection">What pattern or mistake should you remember?</label><textarea id="problem-reflection" maxlength="600" placeholder="For example: I forgot to test an empty input."></textarea><div class="editor-actions"><button type="button" class="btn outline small" id="save-reflection">Save reflection</button><button type="button" class="btn ghost small" id="toggle-review"></button></div></div></div>`;
  $('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">Coding practice</span><h1>Make the idea yours.</h1><p>Start small, reveal a hint when you need one, drop a <code>.cpp</code> file or edit inline, then verify against every test case.</p></div><div class="editor-actions"><a class="btn outline" href="${lessonUrl(selected.lesson)}#verify-code">Open in lesson ${selected.lesson} →</a><a class="btn outline" href="/playground.html">Playground →</a></div></div><div class="workspace"><aside class="card problem-sidebar"><h3>Practice library</h3>${problemList(selected.id)}</aside><div><section class="card practice-card">${pill(selected.difficulty,selected.difficulty==='Medium'?'violet':'mint')}<h1>${esc(selected.title)}</h1><p>${esc(selected.prompt)}</p><div class="examples"><div class="example-box"><strong>Sample input</strong><pre>${esc(selected.input)}</pre></div><div class="example-box"><strong>Expected output</strong><pre>${esc(selected.output)}</pre></div></div>${planningHtml}<div class="hints"><button class="btn outline small" id="reveal-hint">Reveal a hint (${selected.hints.length})</button><span class="small muted">Try for a few minutes first.</span></div><ol class="hint-list" id="hint-list"></ol></section><section class="card practice-card"><div class="editor-head"><div><span class="eyebrow">Your solution</span><h3>C++17 editor or file upload</h3></div><div class="editor-actions" style="margin:0"><label class="btn outline small" for="practice-file-upload">Upload .cpp to verify<input id="practice-file-upload" type="file" accept=".cpp,.cc,.cxx,.txt" hidden></label><span class="pill">${selected.testCount} test cases</span></div></div><textarea id="code-editor" class="editor" spellcheck="false" aria-label="C++ solution"></textarea><div class="editor-actions"><button class="btn outline" id="run-sample">Run sample</button><button class="btn dark" id="submit-code">Check all tests →</button><button class="btn ghost" id="reset-code">Reset starter</button></div><div id="code-result" class="result-panel" role="status"></div></section></div></div>`;
  const draftKey=`dsa_draft_${selected.id}`;const editor=$('#code-editor');editor.value=localStorage.getItem(draftKey)||selected.starter;editor.oninput=()=>localStorage.setItem(draftKey,editor.value);
  $('#problem-reflection').value=state.progress.reflections?.[selected.id]||'';
  const reviewButton=$('#toggle-review');
  const paintReview=()=>reviewButton.textContent=state.progress.review?.includes(selected.id)?'Remove from revisit queue':'Revisit this problem later';
  paintReview();
  $('#save-reflection').onclick=async()=>{if(!state.user)return location.assign(authLink());state.progress.reflections[selected.id]=$('#problem-reflection').value.trim();await saveProgress();toast('Reflection saved to your account.');};
  reviewButton.onclick=async()=>{if(!state.user)return location.assign(authLink());const review=new Set(state.progress.review||[]);if(review.has(selected.id))review.delete(selected.id);else review.add(selected.id);state.progress.review=[...review];await saveProgress();paintReview();toast('Revisit queue updated.');};
  let visible=0;$('#reveal-hint').onclick=()=>{if(visible<selected.hints.length){visible++;$('#hint-list').innerHTML=selected.hints.slice(0,visible).map(h=>`<li>${esc(h)}</li>`).join('');$('#reveal-hint').textContent=`Reveal next hint (${selected.hints.length-visible} left)`;}else toast('All hints are visible.');};
  $('#reset-code').onclick=()=>{editor.value=selected.starter;localStorage.setItem(draftKey,editor.value);$('#code-result').innerHTML='';toast('Starter code restored.');};
  async function run(grade){if(!state.user)return location.assign(authLink());const button=grade?$('#submit-code'):$('#run-sample');button.disabled=true;button.textContent=grade?'Checking…':'Running…';try{const result=await post(grade?'/api/grade':'/api/run',grade?{problemId:selected.id,code:editor.value}:{code:editor.value,input:selected.input});if(!result.compiled){$('#code-result').innerHTML=`<div class="feedback bad">Compiler feedback</div><div class="test-case bad"><pre>${esc(result.error)}</pre></div>`;return;}if(grade){const all=result.passed===result.total;$('#code-result').innerHTML=renderGradeCasesHtml(result);state.progress.attempts[selected.id]=(state.progress.attempts[selected.id]||0)+1;if(all&&!state.progress.solved.includes(selected.id))state.progress.solved.push(selected.id);if(!all)state.progress.quizMisses[selected.topic]=(state.progress.quizMisses[selected.topic]||0)+1;await saveProgress();if(all){const active=activeSet();if(active&&active.ids.includes(selected.id)){active.passed=[...new Set([...(active.passed||[]),selected.id])];sessionStorage.setItem('dsa_active_set',JSON.stringify(active));}}}else{$('#code-result').innerHTML=`<div class="feedback ${result.ok?'good':'bad'}">${result.ok?'Program ran':'Program did not finish successfully'}</div><div class="test-case"><strong>Output</strong><pre>${esc(result.stdout||'(no output)')}</pre>${result.stderr?`<pre>${esc(result.stderr)}</pre>`:''}</div>`;}}catch(error){toast(error.message);}finally{button.disabled=false;button.textContent=grade?'Check all tests →':'Run sample';}}
  $('#practice-file-upload').onchange = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    editor.value = await file.text();
    localStorage.setItem(draftKey, editor.value);
    e.target.value = '';
    run(true);
  };
  $('#run-sample').onclick=()=>run(false);$('#submit-code').onclick=()=>run(true);
}

const sets=[{id:'beginner',title:'Beginner sprint',minutes:25,level:'First steps',ids:['sum-two','even-odd','sum-n'],note:'Build confidence with input, decisions, and loops.'},{id:'placement',title:'Placement-style round',minutes:40,level:'Challenge',ids:['binary-search','pair-sum','stairs'],note:'Explain your approach, code it, and test edge cases.'}];
function activeSet(){try{return JSON.parse(sessionStorage.getItem('dsa_active_set')||'null');}catch{return null;}}

function renderExam(){
  if(!state.user)return location.assign(authLink());
  let started=Number(sessionStorage.getItem('dsa_exam_started'));
  if(!started){started=Date.now();sessionStorage.setItem('dsa_exam_started',String(started));}
  $('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">C++ and OOP exam practice</span><h1>Check your foundations.</h1><p>12 mixed questions (MCQ, Fill-in-the-Blank, True/False) · 20 minutes. Answer every item, then submit for explanations. Your result is saved.</p></div></div><div class="timer-hero"><div><span class="eyebrow light">Time remaining</span><div class="timer-clock" id="exam-clock">20:00</div></div><button class="btn primary" id="finish-exam">Submit answers</button></div><div class="card progress-card exam-sheet">${cppExamQuestions.map((q,i)=>renderQuestionFieldset(q,i,'exam')).join('')}<button class="btn dark" id="exam-submit-bottom">Submit answers</button><div id="exam-feedback" role="status"></div></div>`;
  $$('.fib-hint-btn').forEach(btn => {
    btn.onclick = () => {
      const target = document.getElementById(btn.dataset.hintTarget);
      if (target) { target.hidden = !target.hidden; btn.textContent = target.hidden ? 'Show hint' : 'Hide hint'; }
    };
  });
  let draft=[];try{draft=JSON.parse(sessionStorage.getItem('dsa_exam_answers')||'[]');}catch{};
  draft.forEach((answer,i)=>{
    if (answer === null || answer === undefined) return;
    const q = cppExamQuestions[i];
    if (q?.type === 'fib') { const el = $(`input[name="exam-${i}"]`); if (el) el.value = answer; }
    else { const input=$(`input[name="exam-${i}"][value="${answer}"]`); if(input)input.checked=true; }
  });
  const saveDraft = () => sessionStorage.setItem('dsa_exam_answers', JSON.stringify(collectQuestionAnswers(cppExamQuestions, 'exam').map(v => v ?? null)));
  $$('.exam-sheet input').forEach(input=>{ input.onchange=saveDraft; input.oninput=saveDraft; });
  let timer;
  const submit=async(force=false)=>{
    if($('#exam-feedback').dataset.done)return;
    const answers=collectQuestionAnswers(cppExamQuestions,'exam');
    if(!force&&answers.some(x=>x===undefined||String(x).trim()===''))return toast('Answer each question, or let the timer finish.');
    clearInterval(timer);sessionStorage.removeItem('dsa_exam_started');sessionStorage.removeItem('dsa_exam_answers');
    const results=gradeQuiz(cppExamQuestions,answers);
    const score=results.filter(x=>x.correct).length;
    applyQuestionFeedback(cppExamQuestions,results,'exam');
    state.progress.examMocks.push({score,total:cppExamQuestions.length,date:new Date().toISOString()});
    await saveProgress();
    $('#exam-feedback').dataset.done='1';
    $('#exam-feedback').innerHTML=`<div class="feedback ${score>=9?'good':'bad'}">Your score: ${score}/${cppExamQuestions.length}. Result saved.</div><a class="btn outline" style="margin-top:14px" href="/progress.html">View progress →</a>`;
    $('#finish-exam').disabled=true;$('#exam-submit-bottom').disabled=true;$('#exam-feedback').scrollIntoView({behavior:'smooth'});
  };
  $('#finish-exam').onclick=()=>submit();$('#exam-submit-bottom').onclick=()=>submit();
  const tick=()=>{const remaining=Math.max(0,20*60*1000-(Date.now()-started));$('#exam-clock').textContent=`${String(Math.floor(remaining/60000)).padStart(2,'0')}:${String(Math.floor((remaining%60000)/1000)).padStart(2,'0')}`;if(remaining===0)submit(true);};tick();if(!$('#exam-feedback').dataset.done)timer=setInterval(tick,1000);
}

function renderMock(){if(params.has('exam'))return renderExam();let active=activeSet();
  if(!active){$('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">Exam and timed practice</span><h1>Check one step at a time.</h1><p>Begin with a general C++ and OOP question set. Coding sprints and placement rounds are here for later.</p></div></div><div class="card mock-card exam-feature">${pill('Start here','mint')}<h3>First-year C++ and OOP mock</h3><p>Check the basics before moving into DSA: syntax, loops, functions, vectors, and classes.</p><ul><li>12 mixed questions (MCQ, Fill-in-the-Blank, True/False)</li><li>20 minutes</li><li>Explanations after submission</li></ul><a class="btn dark" href="/mock.html?exam=1">Start exam mock →</a></div><h2 class="resource-heading">Coding sets for later</h2><div class="mock-grid later-mocks">${sets.map(s=>`<div class="card mock-card">${pill(s.level,s.id==='placement'?'violet':'mint')}<h3>${s.title}</h3><p>${s.note}</p><ul><li>${s.minutes} minutes</li><li>${s.ids.length} coding problems</li><li>Hints remain available</li></ul><button class="btn dark" data-start="${s.id}">Start ${s.title.toLowerCase()} →</button></div>`).join('')}</div><div class="banner"><div><h3>Mock interview ritual</h3><p>Clarify the task, trace an example, describe brute force, improve, code, and test. Saying it aloud counts as practice.</p></div><a class="btn primary" href="/resources.html">See the roadmap →</a></div>`;$$('[data-start]').forEach(btn=>btn.onclick=()=>{if(!state.user)return location.assign(authLink());const s=sets.find(x=>x.id===btn.dataset.start);sessionStorage.setItem('dsa_active_set',JSON.stringify({id:s.id,started:Date.now(),duration:s.minutes*60,ids:s.ids,passed:[]}));renderMock();});return;}
  const s=sets.find(x=>x.id===active.id);if(!s){sessionStorage.removeItem('dsa_active_set');return renderMock();}
  $('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">Timed set in progress</span><h1>${s.title}</h1><p>${s.note}</p></div></div><div class="timer-hero"><div><span class="eyebrow light">Time remaining</span><div class="timer-clock" id="timer-clock">--:--</div><p>${(active.passed||[]).length}/${s.ids.length} solved in this set</p></div><button class="btn primary" id="finish-set">Finish set</button></div><div class="week-grid">${s.ids.map((id,i)=>{const p=state.problems.find(x=>x.id===id);return `<div class="card week-card"><div class="week-card-top">${pill(p.difficulty,'mint')}<span class="week-number">0${i+1}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.prompt)}</p><a class="btn outline" href="${problemUrl(id,s.id)}">${active.passed?.includes(id)?'Solved ✓':'Open problem →'}</a></div>`;}).join('')}</div>`;
  let timer=null;
  const tick=()=>{const left=Math.max(0,active.started+active.duration*1000-Date.now());$('#timer-clock').textContent=`${String(Math.floor(left/60000)).padStart(2,'0')}:${String(Math.floor((left%60000)/1000)).padStart(2,'0')}`;if(left===0){clearInterval(timer);finish();}};
  async function finish(){clearInterval(timer);const current=activeSet();if(!current)return;sessionStorage.removeItem('dsa_active_set');state.progress.timedSets.push({id:s.id,score:(current.passed||[]).length,total:s.ids.length,duration:s.minutes,date:new Date().toISOString()});await saveProgress();toast(`Set complete: ${(current.passed||[]).length}/${s.ids.length} solved.`);renderMock();}
  $('#finish-set').onclick=finish;tick();if(activeSet())timer=setInterval(tick,1000);
}

function renderProgress(){if(!state.user){$('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">Your progress</span><h1>See how far you have come.</h1><p>Create an account to save lessons, quizzes, coding tasks, and exam results${state.capabilities.postgres ? '' : ' on this computer'}.</p></div></div><div class="card progress-card"><h3>Start with lesson 1.</h3><p>Your path begins with one short C++ session.</p><a class="btn dark" style="margin-top:18px" href="${authLink()}">Create an account →</a></div>`;return;}
  const p=state.progress,reviewProblems=(p.review||[]).map(id=>state.problems.find(problem=>problem.id===id)).filter(Boolean),cppDone=p.complete.filter(id=>id<=12).length,quizDone=countCppQuizzesPassed(),codeDone=cppProblems().filter(x=>p.solved.includes(x.id)).length,weak=Object.entries(p.quizMisses).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]);
  $('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">Your progress</span><h1>Keep the momentum.</h1><p>Beginner C++ is tracked separately, so you can see your first milestone clearly.</p></div></div><div class="card progress-card cpp-progress"><span class="eyebrow">First milestone</span><h2>${cppPercent()}% of C++ foundations complete</h2><p>${cppDone} of 12 lessons completed</p><div class="mini-bar"><span style="width:${cppPercent()}%"></span></div><a class="btn dark" href="${lessonUrl(firstNext().id)}">Continue: ${esc(firstNext().title)} →</a></div><div class="stat-row progress-stats"><div class="card stat-card"><div><strong>${quizDone}/12</strong><br><span>lesson quizzes passed</span></div></div><div class="card stat-card"><div><strong>${codeDone}/${cppProblems().length}</strong><br><span>C++ coding tasks verified</span></div></div><div class="card stat-card"><div><strong>${p.examMocks.length}</strong><br><span>exam mocks finished</span></div></div><div class="card stat-card"><div><strong>${Math.round(p.complete.filter(id=>id>12).length/24*100)}%</strong><br><span>later DSA path</span></div></div></div><div class="progress-layout"><div><section class="card progress-card"><h3>Your C++ weeks</h3>${weeks.slice(0,4).map((w,i)=>{const count=lessons.filter(x=>x.week===i+1&&p.complete.includes(x.id)).length;return `<div class="progress-week"><div class="week-foot"><span>Week ${i+1} · ${esc(w.title)}</span><span>${count}/3</span></div><div class="mini-bar"><span style="width:${count/3*100}%"></span></div></div>`;}).join('')}</section><section class="card progress-card"><h3>Exam practice</h3>${p.examMocks.length?p.examMocks.slice().reverse().slice(0,5).map(x=>`<div class="weak-row"><span>${new Date(x.date).toLocaleDateString()}</span><strong>${x.score}/${x.total}</strong></div>`).join(''):'<p>No exam mock yet. Try it after your first few C++ weeks.</p>'}<a class="btn outline small" style="margin-top:15px" href="/mock.html">Exam and timed sets →</a></section></div><aside><section class="card progress-card"><span class="eyebrow">Review queue</span><h3>Topics to revisit</h3>${weak.length?weak.slice(0,6).map(([topic,n])=>`<div class="weak-row"><span>${esc(topic)}</span><strong>${n} ${n===1?'miss':'misses'}</strong></div>`).join(''):'<p>Nothing here yet. Missed checks and failed tests will form a review queue.</p>'}</section><section class="card progress-card"><span class="eyebrow">Pattern review</span><h3>Problems to revisit</h3>${reviewProblems.length?reviewProblems.map(problem=>`<div class="review-problem"><a href="${problemUrl(problem.id)}"><strong>${esc(problem.title)}</strong><span>${esc(problem.topic)} →</span></a>${p.reflections?.[problem.id]?`<p>${esc(p.reflections[problem.id])}</p>`:''}</div>`).join(''):'<p>Mark a problem for later and save what you missed. It will appear here.</p>'}</section><section class="card progress-card"><h3>Later, when ready</h3><p>DSA patterns lead into easy LeetCode and NeetCode practice. Python is an optional next language after C++ foundations.</p><a class="btn outline small" style="margin-top:17px" href="/dsa.html">Explore DSA →</a></section></aside></div>`;
  const reported = externalProblemPath.filter(item => externalSolved(externalEntry(item.id))).length;
  const due = dueExternalProblems();
  $('.progress-stats')?.insertAdjacentHTML('beforeend', `<div class="card stat-card"><div><strong>${reported}/${externalProblemPath.length}</strong><br><span>outside problems self-reported solved</span></div></div>`);
  $('#main aside')?.insertAdjacentHTML('beforeend', `<section class="card progress-card"><span class="eyebrow">Outside practice · self-reported</span><h3>Spaced review</h3><p>${due.length} due now · ${reported} solved. Rebuild a solution from memory before marking it reviewed.</p>${due.length ? due.slice(0,6).map(item => `<div class="review-problem"><a href="/dsa.html#external-${esc(item.id)}"><strong>${esc(item.title)}</strong><span>Review now →</span></a>${externalEntry(item.id)?.note ? `<p>${esc(externalEntry(item.id).note)}</p>` : ''}</div>`).join('') : '<p class="small">No outside problem is due today.</p>'}<a class="btn outline small" style="margin-top:15px" href="/dsa.html#first-problem">Open practice ladder →</a></section>`);
}

async function renderResources(){
  const inline=value=>esc(value).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  const paragraphs=value=>value.split(/\n\s*\n/).filter(Boolean).map(part=>`<p>${inline(part)}</p>`).join('');
  try {
    const catalog=await request('/api/library');
    const selected=params.get('file');
    const all=[...catalog.stages,...catalog.extras].flatMap(section=>section.files);
    const entry=all.find(file=>file.id===selected);
    const file=entry?await request(`/api/library/file?id=${encodeURIComponent(selected)}`):null;
    const fileLink=item=>`<a class="library-file ${selected===item.id?'active':''}" href="/resources.html?file=${encodeURIComponent(item.id)}"><span>${esc(item.name)}</span><small>${esc(item.label)}</small></a>`;
    $('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">One study library</span><h1>Your C++ files, in order.</h1><p>Start with one example. The rest of your notes, projects, and Coding Club references are here when you need them.</p></div></div><div class="library-layout"><div class="library-index"><div class="card library-intro"><strong>Start here</strong><p>1. Read the idea. 2. Predict the output. 3. Run the example. 4. Change a copy.</p><a class="btn dark small" href="/resources.html?file=tutorial%3A001%20Hello%20World.cpp">Open your first program →</a></div>${catalog.stages.map((stage,i)=>`<details class="card library-stage" ${i===0||stage.files.some(x=>x.id===selected)?'open':''}><summary><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(stage.title)}</strong><small>${stage.files.length} ${stage.files.length===1?'example':'examples'}</small></summary><div class="library-stage-body"><p>${esc(stage.why)}</p><div class="library-explanation">${paragraphs(stage.how)}</div><div class="library-files">${stage.files.map(fileLink).join('')}</div><p class="small">Ready to move on: ${esc(stage.ready)}</p></div></details>`).join('')}<details class="card library-stage" ${catalog.extras.some(group=>group.files.some(x=>x.id===selected))?'open':''}><summary><span>＋</span><strong>OOP notes and projects</strong></summary><div class="library-stage-body">${catalog.extras.map(group=>`<div class="library-extra"><h3>${esc(group.title)}</h3><p>${esc(group.description)}</p><div class="library-files">${group.files.map(fileLink).join('')}</div></div>`).join('')}<p class="small">Exam papers, the book PDF, and presentation files are preserved in <code>content/library/cpp/resources/Course-Notes/</code> in Work Mode.</p></div></details><details class="card library-stage"><summary><span>↗</span><strong>Outside references and Coding Club</strong></summary><div class="library-stage-body resource-grid">${sources.filter(x=>x.url).map(x=>`<div class="resource-card">${pill(x.type)}<h3>${esc(x.name)}</h3><p>${esc(x.use)}</p><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Open source ↗</a></div>`).join('')}<p class="small">The local Bootkit and CP roadmap are preserved in <code>content/library/coding-club/</code>.</p></div></details></div><section class="card library-reader"><span class="eyebrow">${file?'Source example':'First step'}</span><h2>${file?esc(file.name):'Your first C++ program'}</h2><p>${file?esc(file.label):'Open 001 Hello World.cpp to see the program, then follow Stage 1 on the left. You only need one file today.'}</p>${file?`<div class="library-code-head"><span>Read-only source · copy into the Playground or a practice file to edit</span><button class="btn outline small" id="copy-library-code">Copy code</button></div><pre class="library-code" id="library-code">${esc(file.text)}</pre><div class="editor-actions"><a class="btn outline" href="/playground.html">Open C++ Playground →</a><a class="btn dark" href="/lesson.html?id=1">Try the matching beginner lesson →</a></div>`:`<div class="library-help">The first program prints a greeting. Look for <code>main()</code>, <code>cout</code>, and <code>return 0</code>. The stage notes explain each line in plain English.</div><a class="btn dark" href="/resources.html?file=tutorial%3A001%20Hello%20World.cpp">Read 001 Hello World.cpp →</a>`}</section></div>`;
    if(file)$('#copy-library-code').onclick=async()=>{try{await navigator.clipboard.writeText(file.text);toast('Code copied. Paste it into your practice file.');}catch{toast('Copy was unavailable. Select the code to copy it.');}};
  } catch(error) {$('#main').innerHTML=`<div class="feedback bad">Could not load the local study library: ${esc(error.message)}</div>`;}
}

function renderPlayground(){
  $('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">C++ playground</span><h1>Write, run, learn.</h1><p>Choose a tiny example or write your own C++17. Your draft and input stay in this browser.</p></div></div><div class="playground-toolbar card"><label for="free-template">Start from an example</label><select id="free-template" aria-label="Choose an example">${Object.entries(playgroundTemplates).map(([id,example])=>`<option value="${id}">${esc(example.name)}</option>`).join('')}</select><button type="button" id="free-load" class="btn outline small">Load example</button><label class="btn outline small" for="free-open">Open .cpp<input type="file" id="free-open" accept=".cpp,.cc,.cxx,.txt" hidden></label><button type="button" id="free-download" class="btn outline small">Download .cpp</button></div><p class="small muted" id="free-template-description">${esc(playgroundTemplates.hello.description)}</p><div class="workspace playground-workspace"><section class="card practice-card"><div class="editor-head"><h3>main.cpp</h3>${pill('C++17','mint')}</div><div class="editor-frame"><pre id="free-lines" class="editor-gutter" aria-hidden="true"></pre><textarea id="free-code" class="editor editor-with-gutter" spellcheck="false" aria-label="C++ playground code" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea></div><div class="editor-status" id="free-status" aria-live="polite"></div><div class="editor-actions"><button type="button" id="free-run" class="btn dark">Run code →</button><span class="small muted">⌘/Ctrl + Enter to run · Tab to indent · Shift + Tab to outdent</span></div></section><section class="card practice-card"><h3>Program input</h3><p class="small">Enter anything your code reads with <code>cin</code>. Leave this blank if it reads nothing.</p><div class="field"><textarea id="free-input" aria-label="Program input" placeholder="Optional input"></textarea></div><h3 style="margin-top:23px">Compiler and output</h3><div id="free-output" class="result-panel" role="status" aria-live="polite"><p>Predict the result, then run the program.</p></div></section></div>`;
  const code=$('#free-code'), input=$('#free-input'), lines=$('#free-lines'), status=$('#free-status');
  code.value=localStorage.getItem('dsa_playground')??playgroundTemplates.hello.code;
  input.value=localStorage.getItem('dsa_playground_input')??'';
  const paint=attachCodeEditor(code,{gutter:lines,status,onChange:value=>localStorage.setItem('dsa_playground',value),onRun:()=>$('#free-run').click()});
  input.oninput=()=>localStorage.setItem('dsa_playground_input',input.value);
  $('#free-template').onchange=()=>{$('#free-template-description').textContent=playgroundTemplates[$('#free-template').value].description;};
  $('#free-load').onclick=()=>{const example=playgroundTemplates[$('#free-template').value];if(code.value!==example.code&&!confirm('Replace your current draft with this example? Download it first if you want to keep a copy.'))return;code.value=example.code;input.value=example.input;localStorage.setItem('dsa_playground',code.value);localStorage.setItem('dsa_playground_input',input.value);$('#free-output').innerHTML='<p>Example loaded. Predict its output, then run it.</p>';paint();code.focus();};
  $('#free-open').onchange=async event=>{const file=event.target.files?.[0];if(!file)return;if(file.size>12000){toast('Choose a C++ file smaller than 12 KB.');event.target.value='';return;}code.value=await file.text();localStorage.setItem('dsa_playground',code.value);paint();$('#free-output').innerHTML='<p>File loaded. Review the input, then run it.</p>';event.target.value='';};
  $('#free-download').onclick=()=>{const blob=new Blob([code.value],{type:'text/x-c++src'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='main.cpp';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
  $('#free-run').onclick=async()=>{if(!state.user)return location.assign(authLink());const button=$('#free-run');button.disabled=true;button.textContent='Running…';$('#free-output').innerHTML='<p>Compiling and running…</p>';try{const result=await post('/api/run',{code:code.value,input:input.value});$('#free-output').innerHTML=result.compiled?`<div class="feedback ${result.ok?'good':'bad'}">${result.ok?'Program finished':'Program stopped'}${result.timedOut?' · Time limit exceeded':''}${result.tooMuch?' · Output limit exceeded':''}</div><div class="test-case"><strong>Standard output</strong><pre>${esc(result.stdout||'(no output)')}</pre>${result.stderr?`<strong>Compiler/runtime messages</strong><pre>${esc(result.stderr)}</pre>`:''}</div>`:`<div class="feedback bad">Compiler feedback · read the first error first</div><div class="test-case bad"><pre>${esc(result.error)}</pre></div>`;}catch(error){$('#free-output').innerHTML=`<div class="feedback bad">${esc(error.message)}</div>`;}finally{button.disabled=false;button.textContent='Run code →';}};
}

function renderAccount(){if(state.user){$('#main').innerHTML=`<div class="page-head"><div><span class="eyebrow">Your account</span><h1>Welcome, ${esc(state.user.name)}.</h1><p>${state.capabilities.postgres ? 'Your lessons, practice, and timed results are saved to your account.' : 'Your lessons, practice, and timed results are saved to this account in this local preview.'}</p></div></div><div class="card progress-card" style="max-width:660px"><h3>${esc(state.user.email)}</h3><p>${state.progress.complete.length} lessons complete · ${state.progress.solved.length} problems verified</p><div class="editor-actions"><a class="btn dark" href="/progress.html">View progress →</a><button class="btn outline" id="acct-gen-token">Generate CLI push token</button><button class="btn outline" id="logout">Sign out</button></div><div id="acct-token-box" style="margin-top:16px"></div></div>`;
  const showTok = tok => {
    if (!tok) return;
    const cmd = cliAuthCommand(tok);
    $('#acct-token-box').innerHTML = `<div class="cli-cmd-row"><code>${esc(cmd)}</code><button type="button" class="btn outline small" data-copy-text="${esc(cmd)}">Copy</button></div>`;
    copyButtonsInit($('#acct-token-box'));
  };
  if (getSavedPushToken()) showTok(getSavedPushToken());
  $('#acct-gen-token').onclick = async () => {
    try {
      const res = await post('/api/push-token', {});
      localStorage.setItem(pushTokenKey(), res.token);
      showTok(res.token);
      toast('CLI push token ready!');
    } catch (err) { toast(err.message); }
  };
  $('#logout').onclick=async()=>{await post('/api/logout',{});location.assign('/index.html');};return;}
  $('#main').innerHTML=`<div class="auth-wrap"><div class="auth-intro"><span class="eyebrow light">Your learning space</span><h1>Save the effort you put in.</h1><p>Keep your lessons, coding attempts, and timed practice together in one account.</p><div style="margin-top:55px;color:#bfe9d2;font-size:1.2rem">36 lessons<br>12 weeks<br>Your pace.</div></div><div class="card auth-card"><div class="auth-tabs"><button id="tab-login" class="active">Sign in</button><button id="tab-register">Create account</button></div><h2 id="auth-title">Welcome back.</h2><p id="auth-subtitle" style="margin-top:8px">Continue from the last lesson you tried.</p><form id="auth-form"><div class="field" id="name-field" hidden><label for="auth-name">Your name</label><input id="auth-name" autocomplete="name" minlength="2" maxlength="60"></div><div class="field"><label for="auth-email">Email</label><input id="auth-email" type="email" autocomplete="email" required></div><div class="field"><label for="auth-password">Password</label><input id="auth-password" type="password" autocomplete="current-password" required></div><button class="btn dark" id="auth-submit">Sign in</button><div id="auth-error" role="alert"></div></form><div class="account-notice">${state.capabilities.sandboxRunner ? 'Accounts and progress are saved in a managed database. Submitted C++ and Python code executes inside an isolated, network-disabled Vercel Sandbox; avoid putting sensitive secrets in submissions.' : 'This local preview stores accounts on this computer. Public hosting will require an isolated code runner and production account setup.'}</div></div></div>`;
  let mode='login';function setMode(next){mode=next;$('#tab-login').classList.toggle('active',mode==='login');$('#tab-register').classList.toggle('active',mode==='register');$('#name-field').hidden=mode!=='register';$('#auth-name').required=mode==='register';$('#auth-password').autocomplete=mode==='register'?'new-password':'current-password';$('#auth-password').minLength=mode==='register'?10:1;$('#auth-title').textContent=mode==='register'?'Start learning today.':'Welcome back.';$('#auth-subtitle').textContent=mode==='register'?'A place for every lesson, attempt, and small win.':'Continue from the last lesson you tried.';$('#auth-submit').textContent=mode==='register'?'Create account':'Sign in';$('#auth-error').innerHTML='';}
  $('#tab-login').onclick=()=>setMode('login');$('#tab-register').onclick=()=>setMode('register');
  $('#auth-form').onsubmit=async e=>{e.preventDefault();const button=$('#auth-submit');button.disabled=true;try{await post(mode==='login'?'/api/login':'/api/register',{name:$('#auth-name').value,email:$('#auth-email').value,password:$('#auth-password').value});const redirect=params.get('redirect');location.assign(redirect?.startsWith('/')&&!redirect.startsWith('//')?redirect:'/index.html');}catch(error){$('#auth-error').innerHTML=`<div class="feedback bad">${esc(error.message)}</div>`;}finally{button.disabled=false;}};
}

async function init(){try{const [me,problemData]=await Promise.all([request('/api/me'),request('/api/problems')]);state.user=me.user;if(me.capabilities)state.capabilities={...state.capabilities,...me.capabilities};state.problems=problemData.problems;if(state.user){const p=await request('/api/progress');state.progress={...defaultProgress(),...p.progress};}}catch(error){console.error(error);$('#main').innerHTML=`<div class="feedback bad">The server is unavailable. Reload the page in a moment.</div>`;return;}shell();const renderers={home:renderHome,course:renderCourse,dsa:renderDSA,python:renderPython,lesson:renderLesson,practice:renderPractice,mock:renderMock,progress:renderProgress,resources:renderResources,account:renderAccount,playground:renderPlayground};(renderers[page]||renderHome)();}
init();
