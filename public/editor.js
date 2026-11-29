export const playgroundTemplates = {
  hello: {name:'Hello world', description:'Start with output and one small edit.', input:'', code:`#include <iostream>

int main() {
  std::cout << "Hello, learner!\\n";
  return 0;
}`},
  input: {name:'Read two numbers', description:'Change the arithmetic and try negative input.', input:'7 3', code:`#include <iostream>

int main() {
  int a, b;
  std::cin >> a >> b;
  std::cout << "Sum: " << a + b << "\\n";
  return 0;
}`},
  oop: {name:'A small class', description:'Try changing the constructor and calling increment twice.', input:'', code:`#include <iostream>

class Counter {
  int value_;
public:
  explicit Counter(int start) : value_(start) {}
  void increment() { ++value_; }
  int value() const { return value_; }
};

int main() {
  Counter counter(3);
  counter.increment();
  std::cout << counter.value() << "\\n";
}`},
  vector: {name:'Scan a vector', description:'Add a negative number and predict the total.', input:'', code:`#include <iostream>
#include <vector>

int main() {
  std::vector<int> values{2, 4, 6};
  int total = 0;
  for (int value : values) total += value;
  std::cout << total << "\\n";
}`}
};

// A lightweight textarea editor that keeps native text selection and accessibility.
export function attachCodeEditor(textarea, {gutter, status, onChange, onRun, indentSize = 2, indentAfter = '{'}) {
  const indent = ' '.repeat(indentSize);
  const paint = () => {
    const value = textarea.value;
    if (gutter) gutter.textContent = Array.from({length: value.split('\n').length}, (_, i) => i + 1).join('\n');
    if (status) {
      const before = value.slice(0, textarea.selectionStart);
      const line = before.split('\n').length;
      const column = before.length - before.lastIndexOf('\n');
      status.textContent = `Ln ${line}, Col ${column} · ${value.length} characters · Draft saved locally`;
    }
  };
  const changed = () => { paint(); onChange?.(textarea.value); };
  textarea.addEventListener('input', changed);
  textarea.addEventListener('click', paint);
  textarea.addEventListener('keyup', paint);
  textarea.addEventListener('scroll', () => { if (gutter) gutter.scrollTop = textarea.scrollTop; });
  textarea.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); onRun?.(); return; }
    if (event.key === 'Tab') {
      event.preventDefault();
      const start = textarea.selectionStart, end = textarea.selectionEnd;
      if (start === end && !event.shiftKey) {
        textarea.setRangeText(indent, start, end, 'end');
      } else {
        const lineStart = textarea.value.lastIndexOf('\n', start - 1) + 1;
        const block = textarea.value.slice(lineStart, end);
        const lines = block.split('\n');
        const edited = lines.map(line => event.shiftKey ? line.replace(new RegExp(`^ {1,${indentSize}}`), '') : `${indent}${line}`).join('\n');
        textarea.setRangeText(edited, lineStart, end, 'preserve');
        textarea.setSelectionRange(lineStart, lineStart + edited.length);
      }
      changed();
    } else if (event.key === 'Enter' && !event.shiftKey) {
      const start = textarea.selectionStart;
      const current = textarea.value.slice(textarea.value.lastIndexOf('\n', start - 1) + 1, start);
      const currentIndent = current.match(/^\s*/)?.[0] || '';
      event.preventDefault();
      textarea.setRangeText(`\n${currentIndent}${current.trimEnd().endsWith(indentAfter) ? indent : ''}`, start, textarea.selectionEnd, 'end');
      changed();
    }
  });
  paint();
  return paint;
}
