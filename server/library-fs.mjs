import { readFile, readdir, realpath, stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const libraryRoot = resolve(fileURLToPath(new URL('../content/library/', import.meta.url)));
const stageRoot = join(libraryRoot, 'cpp', 'learning-path');
const projectRoot = 'cpp/resources/Free-Resources/cpp_basic_to_advance/Projects';

const firstLine = (source, label) => source.match(new RegExp(`^\\*\\*${label}:\\*\\* (.+)$`, 'm'))?.[1] || '';

export async function libraryCatalogFs() {
  const names = (await readdir(stageRoot)).filter(name => /^\d\d_[A-Z_]+$/.test(name)).sort();
  const stages = await Promise.all(names.map(async (name) => {
    const source = await readFile(join(stageRoot, name, 'README.md'), 'utf8');
    const files = [...source.matchAll(/^\d+\. \[([^\]]+\.cpp)\]\([^)]+\) — (.+)\.$/gm)]
      .map(([, filename, label]) => ({ id: `tutorial:${filename}`, name: filename, label }));
    const howHeading = source.match(/^## (?:How it works|What the first program means)$/m);
    const how = howHeading ? source.slice(howHeading.index + howHeading[0].length).split('\n## ')[0].trim() : '';
    return {
      id: name,
      title: source.match(/^# (.+)$/m)?.[1] || name,
      why: firstLine(source, 'Why this stage'),
      ready: firstLine(source, 'Ready to continue when'),
      how,
      files
    };
  }));
  const extras = [
    { id: 'oop', title: 'OOP revision notes', description: 'Read after your first class example.', files: [{ id: 'oop-notes', name: 'OOP study notes', label: 'Classes, encapsulation, inheritance, and exam review' }] },
    {
      id: 'projects',
      title: 'Project code, for later',
      description: 'Code-reading case studies after classes and files. Do not use the login or password demos for real credentials.',
      files: [
        { id: 'project:pass-gen/main.cpp', name: 'Password generator: functions', label: 'Menu, strings, and functions' },
        { id: 'project:pass-gen/objectOriented.cpp', name: 'Password generator: classes', label: 'Base and derived classes' },
        { id: 'project:login-system/login_system.cpp', name: 'Login system example', label: 'File I/O and menu; plain-text passwords' },
        { id: 'project:quiz-craze/quiz_game.cpp', name: 'Quiz game: functions', label: 'Questions, files, and scoring' },
        { id: 'project:quiz-craze/quiz_game2obj.cpp', name: 'Quiz game: class', label: 'Organizing quiz state in an object' }
      ]
    }
  ];
  return { stages, extras };
}

export async function libraryFileFs(id) {
  if (typeof id !== 'string' || id.length > 150) return null;
  const catalog = await libraryCatalogFs();
  const entry = [...catalog.stages, ...catalog.extras].flatMap(section => section.files).find(file => file.id === id);
  if (!entry) return null;
  let relative;
  if (id.startsWith('tutorial:')) relative = join('cpp', 'examples', entry.name);
  else if (id === 'oop-notes') relative = join('cpp', 'examples', 'object_oriented_programming_in_c_study_notes.md');
  else if (id.startsWith('project:')) relative = join(projectRoot, id.slice('project:'.length));
  else return null;
  const libraryRealRoot = await realpath(libraryRoot);
  const file = await realpath(resolve(libraryRealRoot, relative));
  if (!file.startsWith(libraryRealRoot + sep)) return null;
  if ((await stat(file)).size > 200_000) return null;
  return { id, name: entry.name, label: entry.label, text: await readFile(file, 'utf8') };
}
