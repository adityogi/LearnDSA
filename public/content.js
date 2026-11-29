// Original beginner explanations inspired by the linked resources; no source text is copied.
export const weeks = [
  {title:'Start from zero', stage:'C++ foundations', color:'mint', description:'Make the computer say something, remember values, and make a choice.'},
  {title:'Make programs move', stage:'C++ foundations', color:'mint', description:'Repeat work, package an idea as a function, and learn to debug.'},
  {title:'Work with collections', stage:'C++ toolkit', color:'blue', description:'Store many values, process text, and understand references.'},
  {title:'Think like a programmer', stage:'C++ toolkit', color:'blue', description:'Meet classes, the standard library, and algorithm cost.'},
  {title:'Search and organize', stage:'Core DSA', color:'peach', description:'Sort data, search efficiently, and count with maps.'},
  {title:'Recognize patterns', stage:'Core DSA', color:'peach', description:'Reuse sums and move pointers instead of repeating work.'},
  {title:'Explore possibilities', stage:'Core DSA', color:'peach', description:'Use recursion and backtracking, then model linked nodes.'},
  {title:'Choose a structure', stage:'Core DSA', color:'peach', description:'Use stacks, queues, and trees where they fit.'},
  {title:'Connect the dots', stage:'Placement track', color:'violet', description:'Traverse graphs, find paths, and test greedy choices.'},
  {title:'Remember answers', stage:'Placement track', color:'violet', description:'Build dynamic programming states one small step at a time.'},
  {title:'Practice under pressure', stage:'Placement track', color:'violet', description:'Mix patterns, explain decisions, and prepare for timed rounds.'},
  {title:'Beyond the basics', stage:'Contest preview', color:'gold', description:'Try number theory and advanced structures; finish with a capstone.'}
];

// Each lesson row:
// [title, topic, summary, idea, teachingNotes, code, expected output, exercise, checkpoint, choices, correct choice]
// teachingNotes is an array of { heading, body } sections for a richer "concept" panel.
const raw = [
  ['Your first C++ program','C++ basics',
    'A program is a set of instructions. You write source code, a compiler translates it, and the computer runs the result.',
    'Execution begins in main(). cout prints to the screen. A semicolon ends a statement.',
    [
      {heading:'Think of it like a recipe', body:'A C++ program is like a recipe. The ingredients are your data (numbers, text), and the steps are your instructions. The compiler is the chef that reads the recipe and produces the dish (the running program). If a step is unclear—say, a missing semicolon—the chef stops and complains.'},
      {heading:'The structure of every C++ program', body:'Every standalone C++ program has the same skeleton:\n• `#include <iostream>` — brings in the input/output tools\n• `using namespace std;` — lets you write `cout` instead of `std::cout`\n• `int main() { ... }` — the entry point; execution starts here\n• `return 0;` — tells the operating system "everything went fine"'},
      {heading:'What cout actually does', body:'`cout` is short for "character output." The `<<` operator sends whatever follows it to the screen. You can chain multiple `<<` operators: `cout << "Hello" << " " << "World";` prints "Hello World". The special sequence `\\n` creates a new line.'},
      {heading:'Common mistakes', body:'• Forgetting the semicolon at the end of a statement\n• Writing `Count` or `Cout` instead of `cout` (C++ is case-sensitive)\n• Missing the `#include <iostream>` line—without it, the compiler does not know what `cout` is\n• Using single quotes for strings: `\'Hello\'` is wrong; use `"Hello"`'},
      {heading:'Why this matters', body:'Understanding program structure is the foundation of everything that follows. Every single C++ program you ever write will have `main()`, and almost every one will use `cout`. Get comfortable with this skeleton—it becomes muscle memory.'}
    ],
    `#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello, learner!\\n";\n  return 0;\n}`,'Hello, learner!',
    'Change the greeting, then remove a semicolon on purpose and read the first compiler error.',
    'Where does execution begin?',['In #include','Inside main()','At cout'],1],

  ['Variables, input, and output','Input and output',
    'A variable gives a value a name. Input lets the person running your program choose that value.',
    'Declare a type, read with cin, and print an expression with cout.',
    [
      {heading:'Variables are labeled boxes', body:'Imagine a shelf of labeled boxes. Each box has a name (the variable name) and can hold one thing of a specific type. `int age = 20;` creates a box called `age`, labels it "integer only," and places the number 20 inside it. You can peek at the value anytime or swap it for a new number.'},
      {heading:'Declaring vs. initializing', body:'• **Declaring**: `int x;` — creates the box, but it might contain garbage (a random leftover value)\n• **Initializing**: `int x = 5;` — creates the box AND puts 5 in it\n• **Best practice**: Always initialize your variables. Using an uninitialized variable is a common source of bugs.'},
      {heading:'cin reads from the keyboard', body:'`cin >> x;` waits for the user to type something and press Enter, then stores that value in `x`. The `>>` points toward the variable—think of it as an arrow showing where the data flows. You can read multiple values at once: `cin >> a >> b;` reads two numbers separated by a space.'},
      {heading:'Type matters', body:'• `int` — whole numbers (−2 billion to +2 billion)\n• `double` — decimal numbers (3.14, −0.5)\n• `char` — a single character (\'A\', \'7\', \'!\')\n• `string` — text ("Hello world")\nIf you store 3.7 in an `int`, it silently becomes 3 (truncation, not rounding!).'},
      {heading:'Expressions and arithmetic', body:'C++ evaluates expressions just like math class: `a + b`, `x * 2`, `y / 3`. But beware: `7 / 2` gives `3`, not `3.5`, because both operands are integers. To get `3.5`, make at least one a double: `7.0 / 2`.'}
    ],
    `int a, b;\ncin >> a >> b;\ncout << a + b << "\\n";`,'For input 4 9 → 13',
    'Ask for two numbers and print both their sum and difference.',
    'What does cin do?',['Reads input','Prints output','Compiles code'],0],

  ['Make decisions','Conditions',
    'Programs can take different paths based on a condition.',
    'Use if, else if, and else. Equality is ==; = assigns a value.',
    [
      {heading:'Programs as crossroads', body:'Without conditions, your program is a straight highway—it does the same thing every time. With `if`, the program reaches a crossroad and checks a signpost (the condition). If the sign says "true," it takes one path; otherwise, it takes the other.'},
      {heading:'The if-else ladder', body:'```\nif (condition1) {\n  // path A\n} else if (condition2) {\n  // path B\n} else {\n  // path C (default)\n}\n```\nOnly ONE path runs. The computer checks conditions top-to-bottom and takes the first one that is true. If none match, it takes the `else` branch.'},
      {heading:'= vs == — the classic trap', body:'• `x = 5` **assigns** the value 5 to x\n• `x == 5` **asks** whether x equals 5\nWriting `if (x = 5)` does NOT check equality—it assigns 5 to x (and always evaluates as true). This is one of the most common beginner bugs in C++.'},
      {heading:'Comparison operators', body:'• `==` equal to\n• `!=` not equal to\n• `<` less than\n• `>` greater than\n• `<=` less than or equal\n• `>=` greater than or equal\nYou can combine conditions: `if (age >= 18 && age <= 65)` checks if age is between 18 and 65.'},
      {heading:'Logical operators', body:'• `&&` (AND) — both sides must be true\n• `||` (OR) — at least one side must be true\n• `!` (NOT) — flips true to false and vice versa\nExample: `if (score > 90 || isExtraCredit)` passes if either condition holds.'}
    ],
    `int n; cin >> n;\nif (n % 2 == 0) cout << "EVEN";\nelse cout << "ODD";`,'For input 7 → ODD',
    'Classify a temperature as below, equal to, or above zero.',
    'Which operator tests equality?',['=','==','%'],1],

  ['Loops without getting lost','Loops',
    'A loop repeats a small action while a condition holds.',
    'Check the start, stopping condition, and update. An off-by-one error changes how many times the body runs.',
    [
      {heading:'Why loops exist', body:'Imagine you need to print numbers 1 through 1000. Writing 1000 `cout` lines is absurd. A loop lets you say: "Start at 1, keep going while you have not passed 1000, and add 1 each time." Three lines replace a thousand.'},
      {heading:'Anatomy of a for loop', body:'```\nfor (int i = 0; i < 5; i++) {\n  cout << i << " ";\n}\n```\nThree parts separated by semicolons:\n1. **Init**: `int i = 0` — runs once before the loop\n2. **Condition**: `i < 5` — checked BEFORE each iteration; loop stops when false\n3. **Update**: `i++` — runs AFTER each iteration body\nOutput: `0 1 2 3 4`'},
      {heading:'while vs. for', body:'A `while` loop is simpler: just a condition.\n```\nwhile (n > 0) {\n  cout << n % 10;\n  n /= 10;\n}\n```\nUse `for` when you know how many iterations; use `while` when you just have a stopping condition.'},
      {heading:'The off-by-one trap', body:'• `i < 5` runs for i = 0,1,2,3,4 → **5 times**\n• `i <= 5` runs for i = 0,1,2,3,4,5 → **6 times**\n• Starting at 1 vs. 0 changes the count too\nAlways trace the first and last values mentally before coding.'},
      {heading:'Infinite loops', body:'If the condition never becomes false, the loop runs forever. `while (true) { ... }` is intentionally infinite—used in servers and games—but `for (int i = 0; i < 10; i--)` is an accidental infinite loop because `i` keeps decreasing. Watch for update mistakes.'}
    ],
    `int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n  sum += i;\n}\ncout << sum;`,'15',
    'Print the first n square numbers, one per line.',
    'How many times does i=0; i<5; i++ run?',['4','5','6'],1],

  ['Functions are reusable ideas','Functions',
    'A function gives a task a name so you can use and test it separately.',
    'Parameters are inputs; return gives a result back to the caller.',
    [
      {heading:'Functions are tools in a toolbox', body:'Think of a function as a specialized tool. Instead of rebuilding a screwdriver every time you need one, you build it once, name it, and reach for it whenever you need it. `int square(int x)` is a tool that squares numbers—you define it once and call it a hundred times.'},
      {heading:'Parameters and arguments', body:'• **Parameter**: the variable name in the function definition — `int square(int x)` → `x` is the parameter\n• **Argument**: the actual value you pass when calling — `square(6)` → `6` is the argument\nParameters are placeholders; arguments fill them in.'},
      {heading:'Return values', body:'`return` does two things:\n1. Sends a value back to the caller\n2. Immediately exits the function\n`int square(int x) { return x * x; }` — the caller gets back the computed value. `cout << square(6);` prints 36.'},
      {heading:'void functions', body:'Not every function needs to return something. `void greet(string name) { cout << "Hi, " << name; }` performs an action but returns nothing. You cannot assign its result to a variable.'},
      {heading:'Why functions matter', body:'• **Readability**: `isPrime(n)` is clearer than 6 lines of loop logic\n• **Reusability**: write once, call anywhere\n• **Testability**: you can test one function in isolation\n• **Debugging**: if `square` works, the bug is elsewhere\nRule of thumb: if you copy-paste code, make it a function instead.'}
    ],
    `int square(int x) { return x * x; }\ncout << square(6);`,'36',
    'Write a function that returns the larger of two integers.',
    'What does return do?',['Prints a value','Sends a result to the caller','Starts a loop'],1],

  ['Debug with a plan','Debugging',
    'Errors are normal. Separate compiler errors, wrong answers, and crashes.',
    'Reproduce a tiny example, inspect the first error, trace values, and change one thing at a time.',
    [
      {heading:'Three types of errors', body:'1. **Compile-time errors**: The compiler refuses to build your code (syntax mistakes, typos, missing semicolons). These are the easiest—the compiler tells you the line number.\n2. **Runtime errors**: The program compiles but crashes while running (dividing by zero, accessing invalid memory).\n3. **Logic errors**: The program runs and finishes, but gives the wrong answer. These are the hardest—no error message to guide you.'},
      {heading:'Read error messages from the top', body:'Compilers often print a cascade of errors. One typo on line 5 might trigger 20 error messages. Always fix the FIRST error and recompile. Often, half the other errors vanish because they were consequences of the first.'},
      {heading:'The scientific method of debugging', body:'1. **Reproduce**: Find the smallest input that triggers the bug\n2. **Hypothesize**: "I think the loop runs one too many times"\n3. **Test**: Add a `cout` to print the loop variable each iteration\n4. **Fix**: Change one thing based on what you observed\n5. **Verify**: Confirm the fix works AND does not break other inputs'},
      {heading:'Print debugging', body:'The simplest and most powerful technique: `cout << "checkpoint 1, x = " << x << endl;`\nPlace these at key points to trace your program\'s flow. Remove them (or comment them out) once the bug is fixed. This works in every language and every situation.'},
      {heading:'Rubber duck debugging', body:'Explain your code line by line to an imaginary listener (or a real rubber duck). The act of articulating what each line should do often reveals where your assumption is wrong. If you say "this line adds the current number to the sum" but the code says `sum *= i`, you have found your bug.'}
    ],
    `int total = 0;\nfor (int x : {2, 4, 6}) {\n  total += x;\n  cout << "now " << total << "\\n";\n}`,'now 2 / now 6 / now 12',
    'Break a loop bound and use a print statement to find the first wrong value.',
    'Which compiler error should you read first?',['The first','The last','Only warnings'],0],

  ['Arrays and vectors','Arrays and vectors',
    'An array or vector holds a sequence of values. Each position has an index starting at zero.',
    'vector grows when needed; v[i] reads a value. Valid indexes are 0 through size-1.',
    [
      {heading:'From single variables to collections', body:'A single variable holds one value. What if you need 100 test scores? Creating `score1, score2, ... score100` is impractical. A `vector<int> scores(100)` creates 100 boxes in a row, accessed by number: `scores[0]` through `scores[99]`.'},
      {heading:'vector vs. array', body:'• **C-style array** `int arr[5]` — fixed size, determined at compile time, no built-in safety\n• **std::vector** `vector<int> v(5)` — dynamic size, can grow with `push_back()`, knows its own size via `v.size()`\nUse `vector` by default. It is safer, more flexible, and what modern C++ code prefers.'},
      {heading:'Zero-based indexing', body:'In C++, the first element is at index 0, not 1.\n`vector<int> v = {10, 20, 30};`\n• `v[0]` → 10\n• `v[1]` → 20\n• `v[2]` → 30\n• `v[3]` → ⚠️ UNDEFINED BEHAVIOR — accessing beyond the array\nThe last valid index is always `v.size() - 1`.'},
      {heading:'Iterating over a vector', body:'Three common ways:\n```\n// 1. Index-based\nfor (int i = 0; i < v.size(); i++) cout << v[i];\n\n// 2. Range-based for (preferred for reading)\nfor (int x : v) cout << x;\n\n// 3. Range-based with reference (for modifying)\nfor (int& x : v) x *= 2;\n```'},
      {heading:'Common operations', body:'• `v.push_back(42)` — add 42 at the end\n• `v.pop_back()` — remove the last element\n• `v.size()` — how many elements\n• `v.empty()` — true if no elements\n• `v.clear()` — remove all elements\n• `sort(v.begin(), v.end())` — sort in ascending order'}
    ],
    `vector<int> v = {3, 8, 2};\ncout << v[0] << " " << v.size();`,'3 3',
    'Read n numbers into a vector and find the largest, including all-negative input.',
    'First index of a vector?',['0','1','-1'],0],

  ['Strings are sequences too','Strings',
    'A string is text you can inspect one character at a time.',
    'Use size(), indexing, and a loop. cin reads one word; getline reads a whole line.',
    [
      {heading:'Strings are character arrays', body:'A `string` is essentially a vector of characters. `string s = "code";` stores four characters: `s[0]=\'c\'`, `s[1]=\'o\'`, `s[2]=\'d\'`, `s[3]=\'e\'`. You can loop through them, compare them, and modify them individually.'},
      {heading:'cin vs. getline', body:'• `cin >> s` reads ONE word (stops at the first space or newline)\n• `getline(cin, s)` reads the ENTIRE line (including spaces)\nCommon trap: after `cin >> n`, a leftover newline sits in the buffer. If you then call `getline`, it reads that empty newline. Fix: add `cin.ignore();` before `getline`.'},
      {heading:'Useful string operations', body:'• `s.size()` or `s.length()` — number of characters\n• `s[i]` — access the i-th character\n• `s + t` — concatenation: "Hello" + " World" = "Hello World"\n• `s.substr(pos, len)` — extract a substring\n• `s.find("xyz")` — find position of a substring (string::npos if not found)'},
      {heading:'Characters are numbers', body:'Every character has a numeric ASCII value. `\'A\' = 65`, `\'a\' = 97`, `\'0\' = 48`. This means you can do arithmetic: `char c = \'A\' + 3;` gives `\'D\'`. To check if a character is a digit: `if (c >= \'0\' && c <= \'9\')`.'},
      {heading:'String comparison', body:'Strings compare lexicographically (dictionary order): `"apple" < "banana"` is true. Uppercase letters come before lowercase in ASCII, so `"Zoo" < "apple"` is true. Use `==` to check equality: `if (s == "hello")`.'}
    ],
    `string word = "code";\nfor (char c : word) cout << c << "-";`,'c-o-d-e-',
    'Reverse a word and test one-character input.',
    'Which reads a full line with spaces?',['cin >> s','getline(cin, s)','cout << s'],1],

  ['References and pointers, gently','Memory',
    'A reference is another name for an existing value; a pointer stores an address.',
    'Use references for functions that should update data or avoid copies. Learn the idea before manual memory management.',
    [
      {heading:'References are nicknames', body:'If your friend Alex goes by "Al," both names refer to the same person. Similarly, `int score = 4; int& alias = score;` makes `alias` another name for `score`. Changing `alias` changes `score`—they are the same box.'},
      {heading:'Why references matter for functions', body:'By default, functions get a COPY of their arguments (pass-by-value). Modifying the copy does not affect the original.\n```\nvoid trySwap(int a, int b) { int t=a; a=b; b=t; }  // Does NOT work\nvoid realSwap(int& a, int& b) { int t=a; a=b; b=t; }  // WORKS\n```\nThe `&` makes `a` and `b` refer to the caller\'s actual variables.'},
      {heading:'const references for efficiency', body:'Passing large objects (like vectors) by value means copying all the data. `void print(const vector<int>& v)` passes by reference (no copy) but `const` prevents modification. Best of both worlds: fast AND safe.'},
      {heading:'Pointers (a preview)', body:'A pointer stores a memory address. `int* p = &score;` makes `p` hold the address of `score`. `*p` accesses the value at that address. Pointers are more powerful but also more dangerous—you can point to freed memory or to nothing (`nullptr`). Start with references; learn pointers when needed.'},
      {heading:'When to use which', body:'• **Pass by value** (`int x`): when the function should work on its own copy\n• **Pass by reference** (`int& x`): when the function should modify the original\n• **Pass by const reference** (`const int& x`): when you want speed without modification\nFor small types (int, char, double), pass by value is fine. For large types (string, vector), prefer const reference.'}
    ],
    `int score = 4;\nint &alias = score;\nalias = 9;\ncout << score;`,'9',
    'Write swapValues(int& a, int& b), then explain why pass-by-value would not work.',
    'What is a reference?',['Another name for a value','A loop','A class'],0],

  ['Classes and objects','OOP',
    'A class groups data with operations on that data. An object is one instance.',
    'Keep state private; expose clear public methods. OOP is useful for modeling larger programs.',
    [
      {heading:'From variables to objects', body:'So far, you have stored raw data: an `int` for score, a `string` for name. But in real programs, related data belongs together. A `Student` has a name AND a score AND a grade. A class bundles them into one type.'},
      {heading:'Class anatomy', body:'```\nclass Counter {\nprivate:\n  int value = 0;      // data (hidden)\npublic:\n  void add() { value++; }   // behavior\n  int get() const { return value; }\n};\n```\n• `private` — only the class itself can touch these\n• `public` — anyone can call these\n• `const` after a method means "this method does not change the object"'},
      {heading:'Objects are instances', body:'A class is a blueprint; an object is a house built from it.\n`Counter c1, c2;` creates two independent counters. `c1.add(); c1.add();` makes c1 = 2 while c2 stays at 0. Each object has its own copy of the data.'},
      {heading:'Constructors', body:'A constructor is a special method that runs when you create an object.\n```\nclass Student {\n  string name;\n  int score;\npublic:\n  Student(string n, int s) : name(n), score(s) {}\n};\nStudent s("Alice", 95);\n```\nIt initializes the object\'s data. Without one, members may start with garbage values.'},
      {heading:'Why encapsulation?', body:'Making data `private` is not about secrecy—it is about control. If `score` is public, any code can set `student.score = -999`. If it is private, you force changes through `setScore(int s)` where you can validate: `if (s >= 0 && s <= 100) score = s;`. This prevents impossible states.'},
      {heading:'Composition before inheritance', body:'Ask what the relationship means. A Phone **has a** Battery: make Battery a member of Phone. A Dog **is an** Animal: inheritance may fit if code truly needs to treat different animals through one interface. Composition keeps unrelated details separate and is usually easier to change.'},
      {heading:'Virtual functions and polymorphism', body:'A base reference can refer to a derived object. Mark a base method `virtual`, and mark the derived method `override`, so a call through the base interface chooses the derived behavior. Without virtual, the base version is chosen. If objects may be deleted through a base pointer, give that base class a virtual destructor.'},
      {heading:'Ownership and the Rule of Zero', body:'Prefer members such as `std::string`, `std::vector`, and `std::unique_ptr` that manage their own resources. Then the compiler-generated destructor, copy, and move operations often suffice. Avoid raw owning pointers until you understand lifetime and copying. Start with the runnable Counter, Wallet, Student, composition, and virtual examples below.'}
    ],
    `class Counter {\n  int value = 0;\npublic:\n  void add() { value++; }\n  int get() const { return value; }\n};`,'A Counter can remember its value',
    'Sketch a Student class with a name and a method that prints an introduction.',
    'An object is...',['An instance of a class','A compiler flag','A pointer only'],0],

  ['Use the standard library','STL',
    'C++ already has useful containers and algorithms. You do not need to rebuild everything.',
    'Learn vector, string, sort, and unordered_map; inspect complexity before choosing.',
    [
      {heading:'Standing on the shoulders of giants', body:'The C++ Standard Library (STL) is thousands of lines of well-tested, optimized code that you get for free. Using `sort()` instead of writing your own sorting algorithm saves time AND is likely faster because library implementers are experts.'},
      {heading:'Essential containers', body:'• `vector<T>` — dynamic array, O(1) random access, O(1) amortized push_back\n• `string` — dynamic character array with built-in operations\n• `unordered_map<K,V>` — hash map, average O(1) lookup\n• `map<K,V>` — sorted tree map, O(log n) lookup\n• `set<T>` — sorted unique elements, O(log n) insert/find\n• `stack<T>`, `queue<T>` — LIFO and FIFO adapters'},
      {heading:'Essential algorithms', body:'• `sort(v.begin(), v.end())` — sort ascending, O(n log n)\n• `reverse(v.begin(), v.end())` — reverse order\n• `min(a, b)`, `max(a, b)` — compare two values\n• `min_element(v.begin(), v.end())` — iterator to smallest\n• `count(v.begin(), v.end(), x)` — how many times x appears\n• `find(v.begin(), v.end(), x)` — iterator to first occurrence'},
      {heading:'Include the right header', body:'Each container and algorithm lives in a header:\n• `#include <vector>` for vector\n• `#include <string>` for string\n• `#include <algorithm>` for sort, reverse, min, max\n• `#include <unordered_map>` for unordered_map\nCompetitive programmers sometimes use `#include <bits/stdc++.h>` to include everything, but this is non-standard.'},
      {heading:'Complexity matters', body:'Before choosing a container, think about what operations you need:\n• Need fast random access? → vector\n• Need fast lookup by key? → unordered_map\n• Need sorted order? → map or set\n• Need LIFO? → stack\nThe wrong container can turn an O(n) solution into O(n²).'}
    ],
    `vector<int> a = {5, 1, 4};\nsort(a.begin(), a.end());\ncout << a[0];`,'1',
    'Sort five numbers and print the middle one.',
    'Which header provides vector?',['<vector>','<string>','<map>'],0],

  ['Big-O and a problem-solving ritual','Complexity',
    'Big-O describes how work grows as input grows. Start with a correct simple idea, then improve it.',
    'A single full scan is O(n); nested full scans are O(n²). Use constraints to decide if that matters.',
    [
      {heading:'Why speed matters', body:'Your program might work perfectly on 10 items, but what about 10 million? Big-O notation describes how your program\'s running time grows as the input size (n) increases. It answers: "If I double the input, how much longer does it take?"'},
      {heading:'Common complexities ranked', body:'From fastest to slowest:\n• O(1) — constant: same time regardless of n (array access)\n• O(log n) — logarithmic: halving each step (binary search)\n• O(n) — linear: one pass through the data\n• O(n log n) — linearithmic: sorting\n• O(n²) — quadratic: nested loops (every pair)\n• O(2ⁿ) — exponential: brute-force subsets\nRule of thumb: O(n²) is too slow for n > 100,000.'},
      {heading:'How to analyze your code', body:'Count the loops:\n• One loop over n items → O(n)\n• Two nested loops, each over n → O(n²)\n• A loop that halves the range each time → O(log n)\n• Sorting + one loop → O(n log n) + O(n) = O(n log n)\nBig-O drops constants and lower terms: O(3n + 100) = O(n).'},
      {heading:'The problem-solving ritual', body:'1. **Read** the problem and constraints (n ≤ 10⁵? 10⁶?)\n2. **Brute force** first—get a correct but possibly slow solution\n3. **Analyze** its Big-O\n4. **Optimize** if needed—look for patterns, sorting, hash maps\n5. **Test** with edge cases: empty input, one element, all same, maximum size'},
      {heading:'Constraints guide your approach', body:'• n ≤ 10 → O(n!) or O(2ⁿ) is fine (brute force everything)\n• n ≤ 1000 → O(n²) is fine\n• n ≤ 100,000 → need O(n log n) or O(n)\n• n ≤ 10,000,000 → need O(n) or O(n log n)\nAlways check the constraints before choosing an algorithm.'}
    ],
    `for (int x : a) {\n  if (x == target) found = true;\n}`,'One scan of n values',
    'For n=100000, compare one scan with every pair. Which is practical?',
    'Two full nested loops are usually...',['O(1)','O(n)','O(n²)'],2],

  ['Sorting changes the problem','Sorting',
    'Once values are ordered, neighbors and extremes become easy to reason about.',
    'std::sort is usually O(n log n). Sort a copy if original positions matter.',
    [
      {heading:'Why sorting is powerful', body:'Sorting transforms chaos into order. Once data is sorted:\n• The smallest/largest values are at the ends\n• Equal values are neighbors\n• You can use binary search (O(log n) instead of O(n))\n• Many problems that seem O(n²) become O(n log n) or O(n)'},
      {heading:'std::sort basics', body:'`sort(v.begin(), v.end());` sorts in ascending order using introsort (a hybrid of quicksort, heapsort, and insertion sort). Its average and worst case are both O(n log n). For descending: `sort(v.begin(), v.end(), greater<int>());`'},
      {heading:'Stability matters sometimes', body:'A "stable" sort preserves the relative order of equal elements. `std::sort` is NOT stable. `std::stable_sort` is. This matters when you sort by one field but want ties to remain in their original order.'},
      {heading:'Custom comparators', body:'You can sort by any criterion:\n```\nsort(v.begin(), v.end(), [](int a, int b) {\n  return abs(a) < abs(b);  // sort by absolute value\n});\n```\nFor structs, sort by a specific field or by multiple criteria.'},
      {heading:'Sort a copy when you need original order', body:'Sometimes you need both the sorted and original order (e.g., to report original indices). Create a copy: `vector<int> sorted_v = v; sort(sorted_v.begin(), sorted_v.end());` and use the copy for queries.'}
    ],
    `vector<int> a = {7, 2, 9};\nsort(a.begin(), a.end());\n// a is now {2, 7, 9}`,'2 7 9',
    'Sort a list and find the smallest gap between neighboring values.',
    'Typical std::sort time?',['O(n²) always','O(n log n)','O(1)'],1],

  ['Binary search cuts the space','Binary search',
    'On sorted data, each comparison can discard half the candidates.',
    'Keep an invariant: if the target exists, it is inside [left,right].',
    [
      {heading:'The power of halving', body:'Imagine guessing a number between 1 and 1000. Trying one by one takes up to 1000 guesses. But if someone says "higher" or "lower" after each guess, you can find it in just 10 guesses (since 2¹⁰ = 1024). That is binary search: cutting the search space in half each time.'},
      {heading:'The algorithm step by step', body:'1. Set `left = 0`, `right = n - 1`\n2. While `left <= right`:\n   a. `mid = left + (right - left) / 2` (avoids integer overflow)\n   b. If `a[mid] == target` → found it!\n   c. If `a[mid] < target` → target is in the right half: `left = mid + 1`\n   d. If `a[mid] > target` → target is in the left half: `right = mid - 1`\n3. If the loop ends without finding → target is not present'},
      {heading:'Why left + (right - left) / 2?', body:'The naive `(left + right) / 2` can overflow if left and right are large. `left + (right - left) / 2` is mathematically equivalent but safe from overflow. This is a real interview detail that shows attention to edge cases.'},
      {heading:'Prerequisite: sorted data', body:'Binary search ONLY works on sorted data. If the data is unsorted, you must sort it first (O(n log n)) or use a different approach. This is the most common binary search mistake.'},
      {heading:'Beyond simple search', body:'Binary search is not just for finding values. You can binary search on the ANSWER:\n• "What is the minimum speed to finish on time?" → binary search on speed\n• "What is the largest size that fits?" → binary search on size\nAnytime you can check "is X feasible?" in O(n), you can binary search on X in O(n log n).'}
    ],
    `int l=0, r=(int)a.size()-1;\nwhile(l<=r){\n  int m=l+(r-l)/2;\n  if(a[m]==x) break;\n  if(a[m]<x) l=m+1; else r=m-1;\n}`,'Search space halves each step',
    'Trace left, right, and mid for target 7 in [1,3,5,7,9].',
    'Binary search needs...',['Sorted data','A hash map','A tree'],0],

  ['Count with hash maps','Hash maps',
    'A map connects a key to a value. It can remember counts or earlier positions.',
    'unordered_map gives average O(1) lookup; use map when sorted keys matter.',
    [
      {heading:'The dictionary metaphor', body:'A hash map is like a dictionary: given a word (key), you instantly find its definition (value). `unordered_map<string, int> age; age["Alice"] = 20;` creates a lookup table. Finding Alice\'s age is O(1) on average—regardless of how many entries there are.'},
      {heading:'Counting pattern', body:'The most common use: counting occurrences.\n```\nunordered_map<int, int> freq;\nfor (int x : data) freq[x]++;\n```\nThis creates a frequency table. `freq[x]` starts at 0 (default for int), so `freq[x]++` on first encounter sets it to 1. This pattern solves many problems elegantly.'},
      {heading:'Two-sum pattern', body:'Given an array and target, find two numbers that add to target.\nBrute force: O(n²) — check every pair.\nHash map: O(n) — for each number x, check if `target - x` exists in the map.\nThis is the most famous interview problem, and the hash map solution is what interviewers expect.'},
      {heading:'map vs. unordered_map', body:'• `unordered_map` — hash table, O(1) average, O(n) worst case, unordered\n• `map` — balanced BST, O(log n) guaranteed, keys stay sorted\nUse `unordered_map` by default for speed. Use `map` when you need keys in sorted order or guaranteed O(log n).'},
      {heading:'Common pitfalls', body:'• `m[key]` creates the key with default value if it does not exist. Use `m.count(key)` or `m.find(key)` to check without creating.\n• Hash collisions can degrade unordered_map to O(n). Rare in practice but possible in adversarial inputs (competitive programming anti-hack).'}
    ],
    `unordered_map<int,int> freq;\nfor(int x : a) freq[x]++;\ncout << freq[2];`,'Count of value 2',
    'Find the most frequent value; decide how to break ties.',
    'What does freq[x]++ do?',['Counts x','Sorts x','Deletes x'],0],

  ['Prefix sums reuse work','Prefix sums',
    'When many questions ask for a range total, calculate each prefix once.',
    'If prefix[i] is the sum before i, sum(l..r)=prefix[r+1]-prefix[l].',
    [
      {heading:'The repeated work problem', body:'Imagine you have an array of 1 million numbers and 1 million queries, each asking "what is the sum from index l to index r?" Naively, each query takes O(n), so total time is O(n²). With prefix sums, each query is O(1), so total is O(n).'},
      {heading:'Building the prefix array', body:'`prefix[0] = 0` (empty sum)\n`prefix[1] = a[0]`\n`prefix[2] = a[0] + a[1]`\n...\n`prefix[i] = a[0] + a[1] + ... + a[i-1]`\nIn code:\n```\nvector<long long> p(n+1, 0);\nfor (int i = 0; i < n; i++) p[i+1] = p[i] + a[i];\n```'},
      {heading:'Answering range queries', body:'Sum from index l to r (inclusive) = `p[r+1] - p[l]`\nWhy? `p[r+1]` is the sum of the first r+1 elements, and `p[l]` is the sum of the first l elements. The difference gives exactly the sum of elements l through r.'},
      {heading:'Why prefix is size n+1', body:'The extra element `prefix[0] = 0` represents an empty prefix. Without it, the formula breaks for queries starting at index 0. This is a classic off-by-one fix.'},
      {heading:'Extensions', body:'• **Difference array**: The inverse of prefix sums. Used for range updates instead of range queries.\n• **2D prefix sums**: For summing rectangles in a grid.\n• **XOR prefix**: Replace addition with XOR for range XOR queries.\nMaster 1D first; the concept scales naturally.'}
    ],
    `vector<int> p(n+1,0);\nfor(int i=0;i<n;i++) p[i+1]=p[i]+a[i];\ncout << p[r+1]-p[l];`,'One range answer in O(1)',
    'Answer three range sums from the same array.',
    'Why is prefix size n+1?',['To include an empty prefix','Because arrays start at 1','To sort it'],0],

  ['Two pointers meet in the middle','Two pointers',
    'On sorted data, two positions can move intelligently instead of checking every pair.',
    'If the sum is too small, move the left pointer right; if too large, move the right pointer left.',
    [
      {heading:'The brute force problem', body:'Finding a pair that sums to a target in a sorted array: brute force checks every pair → O(n²). Two pointers does it in O(n) by starting one pointer at each end and moving them inward based on the current sum.'},
      {heading:'The algorithm', body:'1. `left = 0`, `right = n - 1`\n2. Compute `sum = a[left] + a[right]`\n3. If `sum == target` → found!\n4. If `sum < target` → need a bigger sum → move `left` right\n5. If `sum > target` → need a smaller sum → move `right` left\n6. Repeat until `left >= right`\nEach pointer moves at most n times, so total work is O(n).'},
      {heading:'Why it works', body:'Because the array is sorted:\n• Moving `left` right increases the sum (picking a larger value)\n• Moving `right` left decreases the sum (picking a smaller value)\nYou never need to go backward because that would only make the sum worse.'},
      {heading:'Other two-pointer patterns', body:'• **Same-direction**: Both pointers move left-to-right (sliding window is a variant)\n• **Fast-slow**: One pointer moves 1 step, the other 2 steps (cycle detection in linked lists)\n• **Merge**: Two pointers on two different sorted arrays (merge sort\'s merge step)'},
      {heading:'When to suspect two pointers', body:'Look for these clues:\n• The array is sorted (or can be sorted)\n• You need to find a pair/triple with a property\n• Brute force is O(n²) or O(n³)\n• The constraint says n ≤ 10⁵ (need O(n) or O(n log n))'}
    ],
    `int l=0,r=n-1;\nwhile(l<r){\n  int sum=a[l]+a[r];\n  if(sum==target) break;\n  if(sum<target) l++; else r--;\n}`,'At most n pointer moves',
    'Find whether a sorted array contains a pair with target sum.',
    'When sum is too small, move...',['left right','right left','both outward'],0],

  ['Sliding windows keep a range','Sliding window',
    'A window represents a contiguous part of an array. Adjust its edges instead of recomputing it.',
    'For a fixed width k, subtract the outgoing value and add the incoming value.',
    [
      {heading:'The recomputation problem', body:'Finding the maximum sum of k consecutive elements: naive approach recalculates each window from scratch → O(n·k). Sliding window reuses the previous sum → O(n). The window "slides" one position right, dropping one element and adding one.'},
      {heading:'Fixed-size window', body:'```\nint sum = 0;\nfor (int i = 0; i < k; i++) sum += a[i]; // first window\nint maxSum = sum;\nfor (int i = k; i < n; i++) {\n  sum += a[i] - a[i-k]; // slide: add new, remove old\n  maxSum = max(maxSum, sum);\n}\n```\nEach element enters and leaves the window exactly once: O(n).'},
      {heading:'Variable-size window', body:'Sometimes the window size is not fixed. Example: "find the smallest subarray with sum ≥ target."\n```\nint left = 0, sum = 0;\nfor (int right = 0; right < n; right++) {\n  sum += a[right];\n  while (sum >= target) {\n    answer = min(answer, right - left + 1);\n    sum -= a[left++];\n  }\n}\n```\nThe `left` pointer catches up when the condition is met.'},
      {heading:'What can be in the window?', body:'You can track more than just sums:\n• A frequency map (for "longest substring with at most k distinct characters")\n• A count of certain elements\n• A minimum/maximum (using a deque)\nThe key insight: maintain a data structure that updates efficiently when one element enters and one leaves.'},
      {heading:'When to use sliding window', body:'Clues:\n• "Contiguous subarray/substring"\n• "Of size k" or "with at most/at least..."\n• The constraint needs O(n) instead of O(n²)\nIf the problem asks about contiguous sequences and brute force is too slow, think sliding window.'}
    ],
    `int sum=0;\nfor(int i=0;i<k;i++) sum+=a[i];\nfor(int i=k;i<n;i++){\n  sum+=a[i]-a[i-k];\n}`,'Each value enters and leaves once',
    'Find the largest sum of any k consecutive numbers.',
    'A sliding window is...',['Contiguous','Always sorted','A graph'],0],

  ['Recursion calls itself','Recursion',
    'A recursive function solves a smaller version of the same task.',
    'Every recursion needs a base case and progress toward it.',
    [
      {heading:'Recursion is Russian dolls', body:'Open a doll, find a smaller doll inside, open that, find an even smaller one... until you reach the tiniest doll (the base case). Recursion works the same way: a function calls itself with a smaller problem until it reaches a problem so simple it can answer directly.'},
      {heading:'The two essential ingredients', body:'1. **Base case**: a condition where the function returns WITHOUT calling itself. Without this, recursion never ends (stack overflow!).\n2. **Recursive step**: the function calls itself with a SMALLER or SIMPLER input, making progress toward the base case.\n`factorial(0) = 1` (base case)\n`factorial(n) = n × factorial(n-1)` (recursive step)'},
      {heading:'The call stack', body:'Each recursive call adds a "frame" to the call stack. `factorial(4)` calls `factorial(3)`, which calls `factorial(2)`, which calls `factorial(1)`, which calls `factorial(0)`. The stack now has 5 frames. As each call returns, its frame is removed. If the recursion is too deep (say, 1 million levels), the stack overflows.'},
      {heading:'Recursion vs. iteration', body:'Every recursion CAN be rewritten as a loop, but some problems are MUCH easier to express recursively:\n• Tree traversals\n• Graph DFS\n• Divide and conquer (merge sort, quicksort)\n• Backtracking (generating permutations, subsets)\nUse recursion when it makes the code clearer; use iteration when performance matters.'},
      {heading:'Tracing recursive calls', body:'The best way to understand recursion: draw the call tree.\n```\nfact(4)\n└─ 4 * fact(3)\n   └─ 3 * fact(2)\n      └─ 2 * fact(1)\n         └─ 1 * fact(0)\n            └─ returns 1\n```\nThen trace the returns: 1 → 1 → 2 → 6 → 24.'}
    ],
    `int factorial(int n){\n  if(n<=1) return 1;\n  return n*factorial(n-1);\n}`,'factorial(4) = 24',
    'Draw the call stack for factorial(4), then try a sum-to-n function.',
    'What stops recursion?',['A base case','A pointer','A header'],0],

  ['Backtracking explores choices','Backtracking',
    'Try a choice, explore what follows, then undo the choice and try another.',
    'Represent partial choices explicitly. Prune branches that cannot become valid answers.',
    [
      {heading:'Backtracking is exploring a maze', body:'At each fork, you pick one path and walk. If you hit a dead end, you walk BACK to the fork and try the next path. You systematically explore every option without repeating work. That is backtracking: make a choice, explore, undo, try next.'},
      {heading:'The pattern', body:'```\nvoid solve(int step) {\n  if (step == n) { // all choices made\n    processComplete();\n    return;\n  }\n  for (each option at this step) {\n    make(option);     // choose\n    solve(step + 1);  // explore\n    undo(option);     // un-choose (backtrack)\n  }\n}\n```\nThe undo step is what makes it "backtracking" rather than just recursion.'},
      {heading:'Generating all subsets', body:'For set {1, 2, 3}, at each element you have two choices: include it or skip it.\n```\n{}: skip 1, skip 2, skip 3\n{3}: skip 1, skip 2, include 3\n{2}: skip 1, include 2, skip 3\n{2,3}: skip 1, include 2, include 3\n...\n```\nThis generates 2ⁿ subsets. Each path through the decision tree is one subset.'},
      {heading:'Pruning saves time', body:'If you know a partial solution cannot lead to a valid answer, stop exploring that branch early. Example: in the N-Queens problem, if two queens already attack each other, do not bother placing the remaining queens. Pruning can reduce exponential time dramatically.'},
      {heading:'Classic backtracking problems', body:'• Generate all permutations of [1..n]\n• Generate all subsets\n• N-Queens: place n queens on an n×n board with no attacks\n• Sudoku solver\n• Maze pathfinding\nAll follow the same choose-explore-undo pattern.'}
    ],
    `void choose(int i){\n  if(i==n){ printChoice(); return; }\n  choose(i+1);\n  picked.push_back(a[i]);\n  choose(i+1);\n  picked.pop_back();\n}`,'All subsets, one branch at a time',
    'List subsets of {1,2,3}; explain the undo step.',
    'Why pop_back after exploring?',['Undo a choice','Sort values','Stop compilation'],0],

  ['Linked lists connect nodes','Linked lists',
    'A linked list stores a value and a link to the next node.',
    'Moving to the next node is easy; reaching index k requires walking through earlier nodes.',
    [
      {heading:'Arrays vs. linked lists', body:'An array stores elements contiguously in memory—like books lined up on a shelf. A linked list stores each element separately, with a pointer to the next one—like a treasure hunt where each clue leads to the next location. Arrays are fast for access (O(1)); linked lists are fast for insertion/deletion (O(1) at a known position).'},
      {heading:'Node structure', body:'```\nstruct Node {\n  int value;\n  Node* next;\n};\n```\nEach node holds data and a pointer to the next node. The last node\'s `next` is `nullptr`, marking the end of the list.'},
      {heading:'Traversal', body:'You cannot jump to the kth element directly. You must start at the head and follow pointers:\n```\nNode* current = head;\nwhile (current != nullptr) {\n  cout << current->value << " ";\n  current = current->next;\n}\n```\nAccessing the kth element takes O(k) time.'},
      {heading:'Insertion and deletion', body:'• **Insert at front**: O(1) — create new node, point it to old head, update head\n• **Insert at end**: O(n) — walk to the last node, then link\n• **Delete a node**: O(1) if you have a pointer to the previous node\nThis is why linked lists shine when you frequently insert/delete at the beginning.'},
      {heading:'When to use linked lists', body:'In practice, `vector` beats linked lists for most tasks due to cache locality. But linked lists are essential to understand because:\n• They teach pointer manipulation\n• They are building blocks for stacks, queues, hash table chaining\n• Many interview questions involve linked list operations\n• Understanding them makes trees and graphs easier'}
    ],
    `struct Node {\n  int value;\n  Node* next;\n};`,'A chain of nodes',
    'Draw three nodes, then show how to insert one at the front.',
    'Finding the kth node usually costs...',['O(1)','O(k)','O(log k)'],1],

  ['Stacks remember the latest','Stacks',
    'A stack removes the most recently added item first.',
    'Push and pop model undo, bracket matching, and recursive calls.',
    [
      {heading:'A stack of plates', body:'Imagine a stack of plates in a cafeteria. You can only add a plate to the top (push) and remove from the top (pop). The last plate placed is the first one taken—Last In, First Out (LIFO). This simple rule makes stacks surprisingly useful.'},
      {heading:'Stack operations', body:'• `push(x)` — add x to the top, O(1)\n• `pop()` — remove the top element, O(1)\n• `top()` — look at the top element without removing, O(1)\n• `empty()` — check if the stack has no elements\nAll operations are O(1). In C++, use `stack<int> st;` from `<stack>`.'},
      {heading:'Classic application: bracket matching', body:'For each character:\n• If it is `(` or `[` or `{` → push it\n• If it is `)` or `]` or `}` → pop and check if it matches\n• If the stack is empty when you try to pop → unbalanced\n• If the stack is non-empty at the end → unbalanced\nThe stack remembers the most recent unmatched opener.'},
      {heading:'The call stack IS a stack', body:'When a function calls another function, the current function\'s state is pushed onto the call stack. When the called function returns, that state is popped. Recursion is literally stack-based—every recursive call pushes a frame, every return pops one. Stack overflow = too many frames.'},
      {heading:'Other stack applications', body:'• **Undo/Redo**: each action is pushed; Ctrl+Z pops the last action\n• **Expression evaluation**: converting infix to postfix, evaluating postfix\n• **Monotonic stack**: finding next greater/smaller element in O(n)\n• **DFS**: depth-first search uses a stack (explicitly or via recursion)'}
    ],
    `stack<char> st;\nfor(char c : s){\n  if(c=='(') st.push(c);\n  else if(!st.empty()) st.pop();\n}`,'Last in, first out',
    'Check whether a string of parentheses is balanced.',
    'Stack order is...',['FIFO','LIFO','Sorted'],1],

  ['Queues handle the earliest','Queues',
    'A queue removes the oldest waiting item first.',
    'Push at the back; take from the front. This order drives breadth-first search.',
    [
      {heading:'A line at a ticket counter', body:'A queue works like a real-world queue: first person in line is first served. First In, First Out (FIFO). Unlike a stack, you add at one end and remove from the other.'},
      {heading:'Queue operations', body:'• `push(x)` — add x to the back, O(1)\n• `pop()` — remove the front element, O(1)\n• `front()` — look at the front element, O(1)\n• `back()` — look at the last element, O(1)\n• `empty()` — check if empty\nIn C++, use `queue<int> q;` from `<queue>`.'},
      {heading:'BFS uses a queue', body:'Breadth-First Search explores a graph level by level—first all neighbors, then all neighbors-of-neighbors. A queue naturally handles this: add all current neighbors, then process them in order. This is why BFS finds the shortest path in unweighted graphs.'},
      {heading:'Priority queue (bonus)', body:'`priority_queue<int>` is a max-heap: `top()` always returns the largest element. Push and pop are O(log n). Useful for:\n• Finding the kth largest element\n• Dijkstra\'s shortest path\n• Merging k sorted arrays\nFor a min-heap: `priority_queue<int, vector<int>, greater<int>>`.'},
      {heading:'Stack vs. Queue cheat sheet', body:'| Feature | Stack | Queue |\n|---------|-------|-------|\n| Order | LIFO | FIFO |\n| Add | push (top) | push (back) |\n| Remove | pop (top) | pop (front) |\n| Use case | Undo, DFS, brackets | BFS, scheduling |\n| C++ header | `<stack>` | `<queue>` |'}
    ],
    `queue<int> q;\nq.push(4); q.push(9);\ncout << q.front(); q.pop();`,'4',
    'Simulate a ticket line with three arrivals and two departures.',
    'Queue order is...',['FIFO','LIFO','Random'],0],

  ['Trees branch from a root','Trees',
    'A tree connects nodes without cycles. A binary tree has at most two children per node.',
    'Traversal order changes what you see: preorder, inorder, and postorder.',
    [
      {heading:'Trees are upside-down', body:'In CS, trees grow downward. The topmost node is the "root," and it branches into children, which branch into their children, and so on. The nodes with no children are "leaves." A binary tree means each node has at most two children (left and right).'},
      {heading:'Tree terminology', body:'• **Root**: the topmost node\n• **Parent/Child**: a node directly above/below\n• **Leaf**: a node with no children\n• **Depth**: distance from root (root has depth 0)\n• **Height**: longest path from node to a leaf\n• **Subtree**: a node and all its descendants'},
      {heading:'Three ways to traverse', body:'For each node, do three things in different orders:\n• **Inorder** (Left, Node, Right): gives sorted order for BSTs\n• **Preorder** (Node, Left, Right): useful for copying/serializing\n• **Postorder** (Left, Right, Node): useful for deletion, evaluation\nAll are O(n) and naturally recursive.'},
      {heading:'Binary Search Trees (BSTs)', body:'A BST has a rule: left child < parent < right child. This means:\n• Search is O(height) — at each node, go left or right\n• A balanced BST has height O(log n) → search is O(log n)\n• An unbalanced BST degenerates into a linked list → O(n)\nSelf-balancing trees (AVL, Red-Black) prevent degeneration.'},
      {heading:'Why trees matter in DSA', body:'Trees appear everywhere:\n• File systems (directories are tree nodes)\n• HTML/DOM (a tree of elements)\n• Expression parsing (operator trees)\n• Database indexes (B-trees)\n• Heaps (complete binary trees for priority queues)\nMastering trees unlocks a large class of problems.'}
    ],
    `void inorder(Node* p){\n  if(!p) return;\n  inorder(p->left);\n  cout << p->value;\n  inorder(p->right);\n}`,'Left, node, right',
    'Draw a three-level tree and write its inorder sequence.',
    'Inorder visits...',['Left, node, right','Node, left, right','Right only'],0],

  ['Graphs model connections','Graphs',
    'A graph can represent roads, friendships, or dependencies.',
    'Use an adjacency list: for each node, store its neighbors.',
    [
      {heading:'Everything is a graph', body:'A graph is a set of nodes (vertices) connected by edges. Social networks (people connected by friendships), maps (cities connected by roads), the internet (pages connected by links)—all are graphs. Learning graphs means learning to model the real world.'},
      {heading:'Directed vs. undirected', body:'• **Undirected**: edges go both ways (friendships: if A knows B, B knows A)\n• **Directed**: edges have direction (following on Twitter: A follows B, but B might not follow A)\nAn undirected edge {A, B} is stored as two directed edges: A→B and B→A.'},
      {heading:'Adjacency list representation', body:'```\nvector<vector<int>> adj(n);\nadj[0].push_back(1); // edge 0→1\nadj[1].push_back(0); // edge 1→0 (undirected)\n```\nFor each node, store a list of its neighbors. Space: O(V + E). This is the standard representation for sparse graphs.'},
      {heading:'Adjacency matrix alternative', body:'`bool adj[n][n]` where `adj[i][j] = true` means there is an edge from i to j. Space: O(V²). Good for dense graphs or when you need O(1) edge lookup, but wastes space for sparse graphs.'},
      {heading:'Key graph concepts', body:'• **Path**: a sequence of edges connecting two nodes\n• **Cycle**: a path that returns to its starting node\n• **Connected component**: a group of nodes that can all reach each other\n• **Degree**: number of edges connected to a node\n• **Weighted graph**: edges have costs (e.g., distance between cities)'}
    ],
    `vector<vector<int>> adj(n);\nadj[0].push_back(1);\nadj[1].push_back(0);`,'An undirected edge 0—1',
    'Draw a graph of four cities and list neighbors for each.',
    'An adjacency list stores...',['Neighbors','Only distances','Sorted answers'],0],

  ['BFS, DFS, and shortest paths','Graph traversal',
    'BFS explores by distance in edges; DFS follows one branch deeply.',
    'Use a queue for BFS and a stack or recursion for DFS. Mark visited nodes to avoid cycles.',
    [
      {heading:'Two ways to explore', body:'• **BFS** (Breadth-First Search): explore all neighbors first, then their neighbors. Like ripples spreading from a stone dropped in water.\n• **DFS** (Depth-First Search): follow one path as deep as possible before backtracking. Like exploring a maze by always turning left.\nBoth visit every reachable node exactly once: O(V + E).'},
      {heading:'BFS gives shortest paths', body:'In an unweighted graph, BFS finds the shortest path (fewest edges) from the source to every reachable node. Because it explores level by level, the first time it reaches a node is via the shortest path. Use a `dist[]` array to record distances.'},
      {heading:'BFS template', body:'```\nqueue<int> q;\nq.push(start);\nvector<bool> visited(n, false);\nvisited[start] = true;\nwhile (!q.empty()) {\n  int u = q.front(); q.pop();\n  for (int v : adj[u]) {\n    if (!visited[v]) {\n      visited[v] = true;\n      q.push(v);\n    }\n  }\n}\n```'},
      {heading:'DFS template', body:'```\nvector<bool> visited(n, false);\nvoid dfs(int u) {\n  visited[u] = true;\n  for (int v : adj[u]) {\n    if (!visited[v]) dfs(v);\n  }\n}\n```\nOr iteratively with a stack instead of recursion.'},
      {heading:'When to use which', body:'• **BFS**: shortest path in unweighted graphs, level-order traversal, minimum steps\n• **DFS**: cycle detection, topological sort, connected components, path existence\n• **Dijkstra** (later): shortest path in weighted graphs, uses priority queue\nBoth are O(V + E). The choice depends on what you need to find.'}
    ],
    `queue<int> q; q.push(start);\nseen[start]=true;\nwhile(!q.empty()){\n  int u=q.front();q.pop();\n  for(int v:adj[u]) if(!seen[v]){\n    seen[v]=true;q.push(v);\n  }\n}`,'BFS layers spread outward',
    'Trace BFS from node 0 in a four-node graph.',
    'Which structure drives BFS?',['Stack','Queue','Heap'],1],

  ['Greedy choices need a reason','Greedy',
    'A greedy method takes a locally best choice. Sometimes that reaches the global best; sometimes it fails.',
    'Before using greedy, explain why an earlier choice never needs to be undone.',
    [
      {heading:'What is greedy?', body:'A greedy algorithm makes the best-looking choice at each step without looking ahead. Example: making change with the fewest coins—always pick the largest denomination that fits. For US coins (25, 10, 5, 1), this works. For denominations {1, 3, 4} and amount 6, greedy gives 4+1+1=3 coins, but 3+3=2 coins is better. Greedy does NOT always work.'},
      {heading:'When greedy works', body:'Greedy works when:\n1. **Greedy choice property**: a locally optimal choice leads to a globally optimal solution\n2. **Optimal substructure**: the optimal solution contains optimal solutions to subproblems\nYou must PROVE (or at least argue) why greedy works for each specific problem.'},
      {heading:'Classic greedy: activity selection', body:'Given intervals with start and end times, select the most non-overlapping intervals.\n1. Sort by END time\n2. Pick the first interval\n3. Skip all intervals that overlap with the picked one\n4. Repeat\nWhy it works: picking the earliest-ending interval leaves the most room for future intervals.'},
      {heading:'Greedy proof technique', body:'The "exchange argument":\n1. Assume there is an optimal solution that differs from the greedy solution\n2. Show you can swap one of its choices for the greedy choice without making the solution worse\n3. Therefore, the greedy solution is at least as good as the optimal\nThis proves greedy is correct.'},
      {heading:'Common greedy problems', body:'• Interval scheduling (sort by end time)\n• Huffman coding (always merge the two least frequent)\n• Fractional knapsack (best value/weight ratio first)\n• Kruskal/Prim for MST\n• Jump game (can you reach the end?)\nIf greedy fails, try dynamic programming instead.'}
    ],
    `sort(intervals.begin(), intervals.end(), byEnd);\nfor(auto x: intervals){\n  if(x.start >= lastEnd){\n    chosen++; lastEnd=x.end;\n  }\n}`,'Choose earliest finishing compatible interval',
    'Find a counterexample where choosing the longest interval first fails.',
    'A greedy proof explains...',['Why local choices are safe','How to compile','Only the sample'],0],

  ['Dynamic programming starts small','Dynamic programming',
    'DP stores answers to smaller repeated subproblems.',
    'Define a state, transition, base case, and order of computation.',
    [
      {heading:'DP = recursion + memory', body:'Dynamic programming is a fancy name for a simple idea: if you are solving the same subproblem multiple times, store the answer the first time and reuse it. Fibonacci naively: O(2ⁿ). With DP: O(n). Same idea, astronomically different speed.'},
      {heading:'The four steps of DP', body:'1. **Define the state**: What does `dp[i]` represent? (e.g., "number of ways to reach step i")\n2. **Write the transition**: How does `dp[i]` relate to smaller states? (e.g., `dp[i] = dp[i-1] + dp[i-2]`)\n3. **Set base cases**: What are the starting values? (e.g., `dp[0] = 1, dp[1] = 1`)\n4. **Determine computation order**: Fill dp from small to large (bottom-up) or use memoization (top-down)'},
      {heading:'Bottom-up vs. top-down', body:'• **Bottom-up** (tabulation): fill an array from base cases to the answer. No recursion. Usually faster.\n• **Top-down** (memoization): write the recursive solution, add a cache. Easier to code, may have recursion overhead.\nBoth give the same result. Bottom-up is preferred in interviews because it shows you understand the structure.'},
      {heading:'Stair climbing example', body:'Ways to reach step n (can climb 1 or 2 steps):\n• `dp[0] = 1` (one way to be at the ground)\n• `dp[1] = 1` (one step)\n• `dp[i] = dp[i-1] + dp[i-2]` (came from one step back or two steps back)\nThis is the Fibonacci sequence! dp = [1, 1, 2, 3, 5, 8, 13, ...]'},
      {heading:'How to recognize DP problems', body:'Clues:\n• "Count the number of ways..."\n• "What is the minimum/maximum..."\n• Brute force has overlapping subproblems (same calculations repeated)\n• The problem has optimal substructure (optimal answer uses optimal sub-answers)\nIf greedy fails and brute force repeats work → try DP.'}
    ],
    `ways[0]=1; ways[1]=1;\nfor(int i=2;i<=n;i++)\n  ways[i]=ways[i-1]+ways[i-2];`,'Ways to climb n stairs',
    'List ways for steps 0 through 5 and find the pattern.',
    'A DP state represents...',['A smaller answer','A compiler','A pointer'],0],

  ['One-dimensional DP','Dynamic programming',
    'One index can encode how far you have solved a problem.',
    'Test each transition against small cases and avoid reading states before they are ready.',
    [
      {heading:'1D DP structure', body:'The simplest DP: `dp[i]` depends only on earlier values `dp[i-1]`, `dp[i-2]`, etc. The array has one dimension indexed by one variable (the position, the amount, the step count). Fill from left to right.'},
      {heading:'Min-cost climbing stairs', body:'Each step has a cost. You can climb 1 or 2 steps. Minimize total cost to reach the top.\n`dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])`\nBase: `dp[0] = 0, dp[1] = 0` (start at step 0 or 1 for free).\nThis is a classic 1D DP with two transitions.'},
      {heading:'Coin change', body:'Given coin denominations and an amount, find the minimum number of coins.\n`dp[0] = 0`\n`dp[amount] = min over all coins c of (dp[amount - c] + 1)`\nIf `dp[amount]` stays at infinity, it is not achievable. This is the textbook 1D DP problem.'},
      {heading:'Space optimization', body:'If `dp[i]` only depends on `dp[i-1]` and `dp[i-2]`, you do not need the entire array. Keep just two variables:\n```\nint prev2 = 1, prev1 = 1;\nfor (int i = 2; i <= n; i++) {\n  int current = prev1 + prev2;\n  prev2 = prev1;\n  prev1 = current;\n}\n```\nSpace: O(1) instead of O(n).'},
      {heading:'Common 1D DP problems', body:'• Fibonacci / stair climbing\n• House robber (cannot rob adjacent houses)\n• Coin change (min coins for amount)\n• Longest increasing subsequence\n• Maximum subarray (Kadane\'s algorithm)\nMaster these five patterns and you can handle most 1D DP interview questions.'}
    ],
    `dp[0]=0;\nfor(int i=1;i<=n;i++){\n  dp[i]=dp[i-1]+cost[i-1];\n  if(i>=2) dp[i]=min(dp[i],dp[i-2]+cost[i-1]);\n}`,'Choose the cheaper previous path',
    'Write a recurrence for the minimum coins needed for an amount.',
    'What is a transition?',['How a state uses smaller states','A loop syntax','A class method'],0],

  ['Two-dimensional DP','Dynamic programming',
    'Sometimes the answer depends on two changing facts. Then a table can hold states.',
    'For grids, dp[r][c] can count ways to reach a cell from above and left.',
    [
      {heading:'When one dimension is not enough', body:'Some problems need two variables to describe the state. Example: "number of paths in a grid from top-left to bottom-right." You need both the row AND column to know where you are. Hence `dp[r][c]` = number of paths to cell (r, c).'},
      {heading:'Grid path counting', body:'You can only move right or down.\n`dp[0][0] = 1` (starting point)\n`dp[r][c] = dp[r-1][c] + dp[r][c-1]` (came from above + came from left)\nHandle edges: `dp[r][0]` can only come from above; `dp[0][c]` can only come from the left.\nFill row by row, left to right.'},
      {heading:'Edit distance', body:'Given two strings, find the minimum edits (insert, delete, replace) to transform one into the other.\n`dp[i][j]` = min edits for the first i characters of string 1 and first j characters of string 2.\nTransition: consider insert, delete, or replace at each position.\nThis is a fundamental string DP problem.'},
      {heading:'0/1 Knapsack', body:'Given items with weight and value, maximize value within a weight limit.\n`dp[i][w]` = max value using first i items with capacity w.\n• Skip item i: `dp[i-1][w]`\n• Take item i: `dp[i-1][w - weight[i]] + value[i]`\nTake the max of both options.'},
      {heading:'Filling order matters', body:'Always ensure that when you compute `dp[i][j]`, all states it depends on are already computed.\n• For `dp[r][c] = dp[r-1][c] + dp[r][c-1]`: fill top-to-bottom, left-to-right ✓\n• For knapsack `dp[i][w]`: fill by increasing i, any w order ✓\nGet the order wrong and you get garbage results.'}
    ],
    `dp[0][0]=1;\nfor(int r=0;r<R;r++)\n for(int c=0;c<C;c++)\n  if(r||c) dp[r][c]=(r?dp[r-1][c]:0)+(c?dp[r][c-1]:0);`,'Paths through a grid',
    'Fill a 3×3 grid of path counts by hand.',
    'A 2D DP state uses...',['Two indices','Two compilers','Two functions only'],0],

  ['Mix patterns in placement problems','Interview patterns',
    'Real assessments rarely label a problem with its technique. Read the constraints and examples first.',
    'List a brute-force solution, identify repeated work, then choose a pattern and justify it.',
    [
      {heading:'No labels in the real world', body:'LeetCode problems come with tags like "binary search" or "DP." Interviews do not. You must read the problem, understand the constraints, and figure out which tool to reach for. This lesson is about building that instinct.'},
      {heading:'The interview problem-solving framework', body:'1. **Restate** the problem in your own words\n2. **Trace** through the examples by hand\n3. **Brute force**: describe the simplest correct solution (even if slow)\n4. **Analyze** its time and space complexity\n5. **Optimize**: identify bottleneck, apply a pattern\n6. **Code** the solution\n7. **Test** with examples + edge cases\n8. **State** final time and space complexity'},
      {heading:'Pattern recognition clues', body:'• Sorted array + find something → binary search or two pointers\n• Contiguous subarray → sliding window or prefix sums\n• "Number of ways" or "minimum cost" → DP\n• "All possibilities" → backtracking\n• Graph of connections → BFS/DFS\n• Matching brackets or undo → stack\n• Frequency counting → hash map'},
      {heading:'Edge cases to always check', body:'• Empty input (n = 0)\n• Single element (n = 1)\n• All elements the same\n• Already sorted / reverse sorted\n• Negative numbers\n• Maximum constraint size\n• Duplicate elements\nMissing an edge case is the most common reason for incorrect solutions.'},
      {heading:'Practice strategy', body:'• Start with Easy problems. Do not jump to Medium until Easy feels comfortable.\n• Time yourself: 15 min for Easy, 25 min for Medium, 40 min for Hard.\n• If stuck for 10 minutes, look at ONE hint, then try again.\n• After solving, read the top solution and understand it.\n• Review your solved problems weekly.'}
    ],
    `// Checklist:\n// 1. Restate and trace\n// 2. Brute force\n// 3. Analyze cost\n// 4. Improve\n// 5. Test edge cases`,'An explainable plan',
    'Take a pair-sum problem and explain brute force before optimization.',
    'First step for an unfamiliar problem?',['Guess a trick','Restate and trace','Copy a template'],1],

  ['Communicate in a mock interview','Mock interview',
    'Interviewers assess your reasoning as well as your final code. Speak through examples and tradeoffs.',
    'Use a repeatable flow: clarify, example, brute force, improve, code, test, complexity.',
    [
      {heading:'Interviews test thinking, not just code', body:'Many candidates can write correct code. The interviewer wants to see HOW you think. Can you break down a problem? Can you communicate your approach? Can you recognize when you are stuck and pivot? Talking through your process is as important as the final solution.'},
      {heading:'The communication flow', body:'1. "Let me make sure I understand..." (restate the problem)\n2. "Let me trace through this example..." (verify understanding)\n3. "The brute force would be..." (show you can get a correct answer)\n4. "That is O(n²), which might be too slow. I notice that..." (optimize)\n5. "Let me code this up..." (write clean code)\n6. "Let me test with this edge case..." (show thoroughness)'},
      {heading:'What to do when stuck', body:'• Say "I am thinking about..." rather than going silent\n• Revisit the examples—trace through them more carefully\n• Ask yourself: "Have I seen a similar problem?"\n• Consider: "What if the data were sorted?"\n• Start with brute force—it often reveals the pattern\n• Ask the interviewer for a hint if truly stuck (they want you to succeed)'},
      {heading:'Common interview mistakes', body:'• Jumping into code without discussing the approach\n• Not testing the code after writing it\n• Overcomplicating the solution (interviewers prefer simple and correct)\n• Not asking clarifying questions ("Can there be duplicates? Is the array sorted?")\n• Ignoring edge cases\n• Going silent when thinking'},
      {heading:'Practice makes permanent', body:'Do at least 5 mock interviews before the real thing. Use a timer. Practice explaining aloud, even when coding alone. Record yourself and watch for silent gaps, hand-waving, or skipped edge cases. The goal is to make the communication flow feel natural, not rehearsed.'}
    ],
    `// Say aloud:\n// "I will test an empty input,\n//  one value, and duplicates."`,'Clear reasoning',
    'Start a timed mock. Explain one edge case before writing code.',
    'After coding, do you...',['Stop immediately','Test edge cases','Hide complexity'],1],

  ['Your first contest','Contests',
    'Contests add a clock and unfamiliar tasks. Start with beginner rounds and upsolve afterwards.',
    'Solve the easiest task first, read constraints, and save time to test. A missed problem becomes a lesson.',
    [
      {heading:'Why contests?', body:'Contests teach you to code under pressure, manage time, and solve unfamiliar problems. The skills transfer directly to interviews. Even if you place poorly, the problems you upsolve afterward teach you more than grinding easy problems.'},
      {heading:'Contest strategy', body:'1. **Read all problems first** (2-3 minutes). Identify the easiest.\n2. **Solve easiest first**. Get guaranteed points quickly.\n3. **Read constraints** before coding. They tell you which algorithm to use.\n4. **Test before submitting**. A wrong answer costs penalty time.\n5. **Do not get stuck**. If you are stuck for 15+ minutes, move on and return later.'},
      {heading:'Upsolving is where learning happens', body:'After the contest ends, solve the problems you missed—without the clock. Read the editorial, understand the approach, then code it yourself WITHOUT copying. This is called "upsolving." A problem you upsolve teaches you 10x more than a problem you solved easily.'},
      {heading:'Platforms to start', body:'• **Codeforces** — Div 3 and Div 4 contests for beginners. Problems A and B are accessible.\n• **LeetCode contests** — weekly and biweekly, 4 problems each\n• **AtCoder Beginner Contest (ABC)** — problems A through D are approachable\n• **CodeChef Starters** — beginner-friendly rated contests\nStart with the easiest problems on any platform.'},
      {heading:'Growth mindset', body:'Your rating will drop before it rises. Early contests are about learning, not winning. Track:\n• How many problems you solved vs. how many you could have solved\n• What patterns you missed\n• What silly mistakes cost you time\nAfter 20 contests, you will notice dramatic improvement.'}
    ],
    `// Contest loop:\n// read → model → implement → test → submit\n// after: revisit without the clock`,'A repeatable process',
    'Try a short timed set, then write one lesson learned for each missed problem.',
    'Upsolving means...',['Retrying missed problems after a contest','Deleting code','Only reading scores'],0],

  ['Number theory and bit tools','Advanced contests',
    'GCD, modular arithmetic, and bits help with many contest constraints.',
    'Use Euclid for GCD. Modulo keeps large counts bounded but changes arithmetic rules.',
    [
      {heading:'GCD with Euclid\'s algorithm', body:'Greatest Common Divisor: the largest number that divides both a and b.\n`gcd(a, b) = gcd(b, a % b)` until b = 0, then answer is a.\nTrace: gcd(18, 12) → gcd(12, 6) → gcd(6, 0) → 6.\nIn C++17: `#include <numeric>` and use `__gcd(a, b)` or `gcd(a, b)`.'},
      {heading:'Modular arithmetic', body:'When answers are huge (like counting permutations), problems ask for the answer modulo 10⁹+7.\nRules:\n• `(a + b) % m = ((a % m) + (b % m)) % m`\n• `(a * b) % m = ((a % m) * (b % m)) % m`\n• Subtraction and division need extra care (modular inverse for division).\nApply mod at every step to prevent overflow.'},
      {heading:'Bit manipulation basics', body:'• `x & y` — AND: both bits must be 1\n• `x | y` — OR: at least one bit is 1\n• `x ^ y` — XOR: bits must differ\n• `x << k` — left shift: multiply by 2ᵏ\n• `x >> k` — right shift: divide by 2ᵏ\n• `x & (x-1)` — clears the lowest set bit\n• `__builtin_popcount(x)` — count of set bits'},
      {heading:'Power of 2 checks', body:'`x > 0 && (x & (x-1)) == 0` → true if x is a power of 2.\nWhy? A power of 2 has exactly one set bit (e.g., 8 = 1000). Subtracting 1 flips all lower bits (7 = 0111). AND gives 0.'},
      {heading:'Sieve of Eratosthenes', body:'Find all primes up to n in O(n log log n):\n```\nvector<bool> is_prime(n+1, true);\nis_prime[0] = is_prime[1] = false;\nfor (int i = 2; i * i <= n; i++)\n  if (is_prime[i])\n    for (int j = i*i; j <= n; j += i)\n      is_prime[j] = false;\n```\nUsed in many number theory contest problems.'}
    ],
    `int gcd(int a,int b){\n  while(b){ int t=a%b; a=b; b=t; }\n  return a;\n}`,'gcd(18,12) = 6',
    'Trace Euclid for 18 and 12; then test 17 and 5.',
    'Euclid repeatedly uses...',['Remainder','Sorting','A stack'],0],

  ['DSU and range structures','Advanced contests',
    'Some problems repeatedly connect groups; others query changing ranges.',
    'DSU tracks connected components. Fenwick and segment trees support updates and range queries.',
    [
      {heading:'Disjoint Set Union (DSU / Union-Find)', body:'DSU answers: "Are these two elements in the same group?" and "Merge these two groups."\nTwo operations:\n• `find(x)` — returns the representative (root) of x\'s group\n• `union(x, y)` — merges the groups containing x and y\nWith path compression and union by rank: nearly O(1) per operation (amortized).'},
      {heading:'DSU implementation', body:'```\nint parent[N], rank_arr[N];\nvoid init(int n) {\n  for (int i = 0; i < n; i++) parent[i] = i, rank_arr[i] = 0;\n}\nint find(int x) {\n  return parent[x] == x ? x : parent[x] = find(parent[x]);\n}\nvoid unite(int x, int y) {\n  x = find(x); y = find(y);\n  if (x == y) return;\n  if (rank_arr[x] < rank_arr[y]) swap(x, y);\n  parent[y] = x;\n  if (rank_arr[x] == rank_arr[y]) rank_arr[x]++;\n}\n```'},
      {heading:'Fenwick tree (BIT)', body:'A Fenwick tree supports:\n• Point update: `update(i, delta)` — add delta to position i\n• Prefix query: `query(i)` — sum of elements 0 through i\nBoth in O(log n). Simpler to implement than a segment tree. Used when you need dynamic prefix sums.'},
      {heading:'Segment tree', body:'A segment tree supports:\n• Range query: sum/min/max of any interval [l, r]\n• Point or range update\nBoth in O(log n). More versatile than Fenwick but more code. Used in many competitive programming problems.'},
      {heading:'When to use which', body:'• **DSU**: grouping/connectivity problems (Kruskal\'s MST, connected components)\n• **Fenwick**: dynamic prefix sums, count of inversions\n• **Segment tree**: range min/max queries with updates, more complex operations\nLearn DSU first (simplest), then Fenwick, then segment tree.'}
    ],
    `int find(int x){\n  return parent[x]==x ? x : parent[x]=find(parent[x]);\n}`,'A root represents a connected group',
    'Draw parent links after joining {0,1} and {2,3}, then joining the groups.',
    'DSU is for...',['Connected groups','Printing strings','OOP syntax'],0],

  ['Build, explain, and keep going','Capstone',
    'The course ends with a working project and a plan for the next hundred problems.',
    'Choose a small problem, document your choices, test edge cases, and explain complexity.',
    [
      {heading:'Why a capstone?', body:'Everything you have learned—syntax, data structures, algorithms, debugging, complexity—comes together in one project. A capstone proves (to yourself and others) that you can take a problem from idea to working code to explanation.'},
      {heading:'Capstone project ideas', body:'• **Study planner CLI**: track which DSA topics you have covered\n• **Problem tracker**: log problems solved, time spent, difficulty\n• **Mini LeetCode**: create a problem, write test cases, auto-grade submissions\n• **Student grade manager**: classes, students, grades with file I/O\n• **Text-based game**: use OOP for characters, inventory, rooms'},
      {heading:'What makes a good project', body:'1. **Solves a real problem** (even a small one)\n2. **Uses at least 3 concepts** from the course\n3. **Has test cases** for key functions\n4. **Has documentation** explaining design decisions\n5. **Has clear complexity analysis** for critical operations'},
      {heading:'A pattern-first practice plan', body:'After this course, pick one pattern at a time. Learn its clue, derive a simple approach, solve a few variations, and explain why your solution works. When stuck, name the missing insight, study one solution, then re-implement it without looking. Save the mistake in your review queue and revisit it later. Use a timed set occasionally to practise choosing a pattern under pressure. Problem counts are only a rough signal; independent reasoning is the goal.'},
      {heading:'Keep the growth mindset', body:'Every expert was once a beginner who did not give up. You will forget syntax—that is what references are for. You will get stuck on problems—that is where learning happens. You will fail contests—that is how you improve.\n\nThe goal is not to memorize algorithms. The goal is to build the SKILL of breaking down new problems and constructing solutions. That skill grows with practice.'}
    ],
    `// Capstone idea:\n// read tasks → choose data structure\n// implement → test → document → demo`,'A project you can explain',
    'Build a mini study planner or problem tracker, then give a five-minute walkthrough.',
    'A good capstone includes...',['Only code','Code, tests, and explanation','Only a screenshot'],1]
];

export const lessons = raw.map((row,index)=>{
  const [title,topic,summary,idea,teachingNotes,code,output,exercise,question,options,answer]=row;
  return {id:index+1,week:Math.floor(index/3)+1,session:index%3+1,title,topic,summary,idea,teachingNotes,code,output,exercise,question,options,answer,minutes:25};
});

export const lessonById = id => lessons.find(x=>x.id===Number(id));
export const stageFor = lesson => weeks[lesson.week-1].stage;

export const traces = {
  1:[
    {line:1, action:'Bring in the input and output tools (<iostream>)', vars:{}, output:''},
    {line:3, action:'Execution always enters at main()', vars:{}, output:''},
    {line:4, action:'cout sends the string literal to the screen', vars:{}, output:'Hello, learner!'},
    {line:5, action:'Return 0 signals a clean exit to the OS', vars:{exitCode:0}, output:'Hello, learner!'}
  ],
  2:[
    {line:1, action:'Reserve two integer boxes a and b in memory', vars:{a:'?', b:'?'}, output:''},
    {line:2, action:'Read 4 and 9 from keyboard input via cin', vars:{a:4, b:9}, output:''},
    {line:3, action:'Evaluate a + b (13) and send it to cout', vars:{a:4, b:9, 'a+b':13}, output:'13'}
  ],
  3:[
    {line:1, action:'Declare n and read 7 from input', vars:{n:7}, output:''},
    {line:2, action:'Check condition: 7 % 2 is 1, which != 0 (false)', vars:{n:7, 'n % 2':1}, output:''},
    {line:3, action:'Skip the if-branch and run the else-branch', vars:{n:7}, output:'ODD'}
  ],
  4:[
    {line:1, action:'Initialize the accumulator sum at 0', vars:{sum:0}, output:''},
    {line:2, action:'Enter loop with i = 1 (1 <= 5 is true)', vars:{i:1, sum:0}, output:''},
    {line:3, action:'Pass 1: add 1 to sum', vars:{i:1, sum:1}, output:''},
    {line:3, action:'Pass 2: i becomes 2, add 2 to sum', vars:{i:2, sum:3}, output:''},
    {line:3, action:'Pass 3: i becomes 3, add 3 to sum', vars:{i:3, sum:6}, output:''},
    {line:3, action:'Pass 4: i becomes 4, add 4 to sum', vars:{i:4, sum:10}, output:''},
    {line:3, action:'Pass 5: i becomes 5, add 5 to sum', vars:{i:5, sum:15}, output:''},
    {line:2, action:'i becomes 6; 6 <= 5 is false, so loop ends', vars:{i:6, sum:15}, output:''},
    {line:5, action:'Print the final accumulated sum', vars:{sum:15}, output:'15'}
  ],
  5:[
    {line:2, action:'Call square(6) — pass argument 6 into parameter x', vars:{argument:6}, output:''},
    {line:1, action:'Inside square: x = 6, compute x * x = 36 and return it', vars:{x:6, returnVal:36}, output:''},
    {line:2, action:'cout prints the returned value 36', vars:{printed:36}, output:'36'}
  ],
  6:[
    {line:1, action:'Start total at 0 before the loop', vars:{total:0}, output:''},
    {line:2, action:'First element x = 2', vars:{x:2, total:0}, output:''},
    {line:3, action:'Add 2 to total', vars:{x:2, total:2}, output:''},
    {line:4, action:'Print checkpoint line', vars:{x:2, total:2}, output:'now 2'},
    {line:3, action:'Next element x = 4 → total becomes 6', vars:{x:4, total:6}, output:'now 2\nnow 6'},
    {line:4, action:'Last element x = 6 → total becomes 12', vars:{x:6, total:12}, output:'now 2\nnow 6\nnow 12'}
  ],
  7:[
    {line:1, action:'Create vector v with 3 values at indexes 0, 1, 2', vars:{v:'[3, 8, 2]'}, output:''},
    {line:2, action:'Read v[0] (3) and v.size() (3) and print both', vars:{'v[0]':3, 'v.size()':3}, output:'3 3'}
  ],
  8:[
    {line:1, action:'Store "code" as characters c, o, d, e', vars:{word:'"code"', length:4}, output:''},
    {line:2, action:'Char 1: c = \'c\' → print c-', vars:{c:'\'c\''}, output:'c-'},
    {line:2, action:'Char 2: c = \'o\' → print o-', vars:{c:'\'o\''}, output:'c-o-'},
    {line:2, action:'Char 3: c = \'d\' → print d-', vars:{c:'\'d\''}, output:'c-o-d-'},
    {line:2, action:'Char 4: c = \'e\' → print e-', vars:{c:'\'e\''}, output:'c-o-d-e-'}
  ],
  9:[
    {line:1, action:'Create int box named score holding 4', vars:{score:4}, output:''},
    {line:2, action:'Bind reference alias to the exact same memory as score', vars:{score:4, alias:'-> score (4)'}, output:''},
    {line:3, action:'Assign 9 through alias — updates score directly', vars:{score:9, alias:'-> score (9)'}, output:''},
    {line:4, action:'Print score: it is now 9!', vars:{score:9}, output:'9'}
  ],
  10:[
    {line:1, action:'Define the Counter blueprint (class)', vars:{}, output:''},
    {line:2, action:'Keep value private starting at 0', vars:{'private value':0}, output:''},
    {line:4, action:'Public add() safely increments value by 1', vars:{'value after add()':1}, output:''},
    {line:5, action:'Public const get() reads value without modifying state', vars:{'get()':1}, output:'1'}
  ],
  11:[
    {line:1, action:'Initialize vector a with unsorted values', vars:{a:'[5, 1, 4]'}, output:''},
    {line:2, action:'std::sort rearranges elements in-place ascending', vars:{a:'[1, 4, 5]'}, output:''},
    {line:3, action:'Index 0 now holds the smallest value (1)', vars:{'a[0]':1}, output:'1'}
  ],
  12:[
    {line:1, action:'Loop through each element in a (example: a=[4, 7, 2], target=7)', vars:{target:7, found:false}, output:''},
    {line:2, action:'Check x = 4: 4 == 7 is false', vars:{x:4, found:false}, output:''},
    {line:2, action:'Check x = 7: 7 == 7 is true → set found = true', vars:{x:7, found:true}, output:''},
    {line:2, action:'Check x = 2: 2 == 7 is false; scan finishes in O(n)', vars:{x:2, found:true}, output:'found = true'}
  ],
  13:[
    {line:1, action:'Start with unsorted array {7, 2, 9}', vars:{a:'[7, 2, 9]'}, output:''},
    {line:2, action:'std::sort orders the elements in O(n log n)', vars:{a:'[2, 7, 9]'}, output:''},
    {line:3, action:'Extremes and closest neighbors are now adjacent', vars:{min:2, max:9, minGap:2}, output:'2 7 9'}
  ],
  14:[
    {line:1, action:'Search full sorted array [1, 3, 5, 7, 9] for x = 7', vars:{l:0, r:4, x:7}, output:''},
    {line:3, action:'Compute middle index m = 2; inspect a[2] = 5', vars:{l:0, m:2, r:4, 'a[m]':5}, output:''},
    {line:5, action:'a[2] (5) < 7 → discard left half, move l = m + 1 = 3', vars:{l:3, r:4}, output:''},
    {line:3, action:'Compute middle index m = 3; inspect a[3] = 7', vars:{l:3, m:3, r:4, 'a[m]':7}, output:''},
    {line:4, action:'a[3] == 7! Break out with index 3', vars:{answer:3}, output:'3'}
  ],
  15:[
    {line:1, action:'Create empty hash map freq (example a = [2, 3, 2])', vars:{freq:'{}'}, output:''},
    {line:2, action:'x = 2 → freq[2] becomes 1', vars:{freq:'{2: 1}'}, output:''},
    {line:2, action:'x = 3 → freq[3] becomes 1', vars:{freq:'{2: 1, 3: 1}'}, output:''},
    {line:2, action:'x = 2 → freq[2] increments to 2', vars:{freq:'{2: 2, 3: 1}'}, output:''},
    {line:3, action:'Lookup freq[2] in O(1) average time', vars:{'freq[2]':2}, output:'2'}
  ],
  16:[
    {line:1, action:'Start with p[0] = 0 for empty prefix (a = [2, 4, 1])', vars:{p:'[0, 0, 0, 0]'}, output:''},
    {line:2, action:'i = 0: p[1] = 0 + 2 = 2', vars:{i:0, p:'[0, 2, 0, 0]'}, output:''},
    {line:2, action:'i = 1: p[2] = 2 + 4 = 6', vars:{i:1, p:'[0, 2, 6, 0]'}, output:''},
    {line:2, action:'i = 2: p[3] = 6 + 1 = 7', vars:{i:2, p:'[0, 2, 6, 7]'}, output:''},
    {line:3, action:'Query sum(1..2) = p[3] - p[1] = 7 - 2 = 5 in O(1)', vars:{'p[3]':7, 'p[1]':2, answer:5}, output:'5'}
  ],
  17:[
    {line:1, action:'Place l at start, r at end of [1, 2, 4, 7, 11], target=9', vars:{l:0, r:4}, output:''},
    {line:3, action:'Check sum = a[0] + a[4] = 1 + 11 = 12', vars:{l:0, r:4, sum:12}, output:''},
    {line:5, action:'12 > 9 (too large) → move r left to 3', vars:{l:0, r:3}, output:''},
    {line:3, action:'Check sum = a[0] + a[3] = 1 + 7 = 8', vars:{l:0, r:3, sum:8}, output:''},
    {line:5, action:'8 < 9 (too small) → move l right to 1', vars:{l:1, r:3}, output:''},
    {line:4, action:'sum = a[1] + a[3] = 2 + 7 = 9 == target! Found', vars:{l:1, r:3, sum:9}, output:'YES'}
  ],
  18:[
    {line:1, action:'Initialize window sum = 0 (a = [2, 1, 5, 1, 3], k = 3)', vars:{sum:0, k:3}, output:''},
    {line:2, action:'Sum first k=3 elements: 2 + 1 + 5 = 8', vars:{window:'[2,1,5]', sum:8}, output:''},
    {line:4, action:'i = 3: add a[3]=1, drop a[0]=2 → sum = 8 + 1 - 2 = 7', vars:{window:'[1,5,1]', sum:7}, output:''},
    {line:4, action:'i = 4: add a[4]=3, drop a[1]=1 → sum = 7 + 3 - 1 = 9', vars:{window:'[5,1,3]', sum:9}, output:'max = 9'}
  ],
  19:[
    {line:1, action:'Call factorial(4)', vars:{n:4, stack:'[f(4)]'}, output:''},
    {line:3, action:'4 > 1 → wait for 4 * factorial(3)', vars:{n:3, stack:'[f(4), f(3)]'}, output:''},
    {line:3, action:'3 > 1 → wait for 3 * factorial(2)', vars:{n:2, stack:'[f(4), f(3), f(2)]'}, output:''},
    {line:2, action:'Base case: factorial(1) returns 1', vars:{n:1, returns:1}, output:''},
    {line:3, action:'Unwind stack: 2*1=2 → 3*2=6 → 4*6=24', vars:{result:24}, output:'24'}
  ],
  20:[
    {line:1, action:'Start backtracking at index 0 (a = [1, 2])', vars:{i:0, picked:'[]'}, output:''},
    {line:3, action:'Branch 1: skip a[0] and explore choose(1)', vars:{i:1, picked:'[]'}, output:''},
    {line:4, action:'Branch 2: push a[0]=1 into picked', vars:{i:0, picked:'[1]'}, output:''},
    {line:5, action:'Explore remaining choices with 1 included', vars:{i:1, picked:'[1]'}, output:'{1}'},
    {line:6, action:'Backtrack: pop_back() removes 1 so caller state is clean', vars:{i:0, picked:'[]'}, output:''}
  ],
  22:[
    {line:1, action:'Create empty char stack st (input s = "(())")', vars:{st:'[]'}, output:''},
    {line:3, action:'See \'(\' → push onto stack', vars:{c:'\'(\'', st:'[\'(\']'}, output:''},
    {line:3, action:'See \'(\' → push onto stack', vars:{c:'\'(\'', st:'[\'(\', \'(\']'}, output:''},
    {line:4, action:'See \')\' → pop matching \'(\' from top', vars:{c:'\')\'', st:'[\'(\']'}, output:''},
    {line:4, action:'See \')\' → pop last \'(\'; stack is now empty (balanced)', vars:{c:'\')\'', st:'[]'}, output:'balanced'}
  ],
  23:[
    {line:1, action:'Create empty queue q', vars:{q:'[]'}, output:''},
    {line:2, action:'Push 4 then 9 at the back of the queue', vars:{q:'[4, 9]'}, output:''},
    {line:3, action:'Print front (4), then pop 4 so 9 becomes front', vars:{printed:4, q:'[9]'}, output:'4'}
  ],
  24:[
    {line:1, action:'Start inorder(root) on tree (2 with left=1, right=3)', vars:{p:2}, output:''},
    {line:3, action:'Visit left subtree first (node 1)', vars:{p:1}, output:''},
    {line:4, action:'Print node 1, then return up to node 2 and print 2', vars:{p:2}, output:'1 2'},
    {line:5, action:'Visit right subtree (node 3) and print 3', vars:{p:3}, output:'1 2 3'}
  ],
  25:[
    {line:1, action:'Allocate n empty neighbor lists', vars:{'adj[0]':'[]', 'adj[1]':'[]'}, output:''},
    {line:2, action:'Add directed link 0 → 1', vars:{'adj[0]':'[1]', 'adj[1]':'[]'}, output:''},
    {line:3, action:'Add reverse link 1 → 0 to make the edge undirected', vars:{'adj[0]':'[1]', 'adj[1]':'[0]'}, output:'edge 0—1'}
  ],
  26:[
    {line:1, action:'Push start node 0 into queue', vars:{q:'[0]'}, output:''},
    {line:2, action:'Mark start node 0 as seen so we never revisit it', vars:{q:'[0]', seen:'{0}'}, output:''},
    {line:4, action:'Pop front node u = 0', vars:{u:0, q:'[]', seen:'{0}'}, output:''},
    {line:6, action:'Discover unvisited neighbors 1 and 2; mark seen and enqueue', vars:{q:'[1, 2]', seen:'{0, 1, 2}'}, output:''},
    {line:4, action:'Next iteration pops u = 1 (distance 1 layer)', vars:{u:1, q:'[2]', seen:'{0, 1, 2}'}, output:''}
  ],
  27:[
    {line:1, action:'Sort intervals by earliest finish time first', vars:{intervals:'[(1,3), (2,5), (4,7)]'}, output:''},
    {line:3, action:'Pick (1,3): 1 >= 0 → chosen=1, lastEnd=3', vars:{chosen:1, lastEnd:3}, output:''},
    {line:3, action:'Check (2,5): 2 >= 3 is false (overlaps) → skip', vars:{chosen:1, lastEnd:3}, output:''},
    {line:4, action:'Pick (4,7): 4 >= 3 → chosen=2, lastEnd=7', vars:{chosen:2, lastEnd:7}, output:'2 intervals'}
  ],
  28:[
    {line:1, action:'Set base cases ways[0] = 1, ways[1] = 1', vars:{'ways[0]':1, 'ways[1]':1}, output:''},
    {line:3, action:'i = 2: ways[2] = ways[1] + ways[0] = 2', vars:{i:2, 'ways[2]':2}, output:''},
    {line:3, action:'i = 3: ways[3] = ways[2] + ways[1] = 3', vars:{i:3, 'ways[3]':3}, output:''},
    {line:3, action:'i = 4: ways[4] = ways[3] + ways[2] = 5', vars:{i:4, 'ways[4]':5}, output:'5'}
  ],
  29:[
    {line:1, action:'Base state: dp[0] = 0', vars:{'dp[0]':0}, output:''},
    {line:3, action:'Step 1: come from step 0 + cost[0]', vars:{i:1, 'dp[1]':'dp[0]+cost[0]'}, output:''},
    {line:4, action:'Step i >= 2: pick cheaper of 1-step or 2-step jump', vars:{'dp[i]':'min(dp[i-1], dp[i-2]) + cost[i-1]'}, output:''}
  ],
  30:[
    {line:1, action:'Start at top-left cell (0,0) with 1 path', vars:{'dp[0][0]':1}, output:''},
    {line:4, action:'Top row & left col have 1 path each; inner cells sum above + left', vars:{'dp[1][1]':'dp[0][1] + dp[1][0] = 2'}, output:''},
    {line:4, action:'For 3×3 grid, bottom-right cell dp[2][2] = 6', vars:{'dp[2][2]':6}, output:'6'}
  ],
  34:[
    {line:1, action:'Compute gcd(18, 12)', vars:{a:18, b:12}, output:''},
    {line:2, action:'Pass 1: t = 18 % 12 = 6 → a = 12, b = 6', vars:{a:12, b:6}, output:''},
    {line:2, action:'Pass 2: t = 12 % 6 = 0 → a = 6, b = 0', vars:{a:6, b:0}, output:''},
    {line:3, action:'b is 0, loop stops and returns a = 6', vars:{gcd:6}, output:'6'}
  ],
  35:[
    {line:1, action:'Find root representative of node x (say parent=[0,0,1])', vars:{x:2}, output:''},
    {line:2, action:'Recurse up to root 0 and compress path: parent[2] = 0', vars:{'parent[2]':0, root:0}, output:'root = 0'}
  ]
};

export const sources = [
  {name:'LearnCpp',type:'Beginner C++',group:'main',url:'https://www.learncpp.com/',use:'Plain-English C++ lessons from writing a first program through debugging, functions, and classes.'},
  {name:'Your ordered local C++ files',type:'Local course',group:'main',path:'content/library/cpp/learning-path/README.md',use:'A nine-stage route through 143 ordered local examples, with explanations, practice tasks, and optional projects.'},
  {name:'CodeWithHarry C++ tutorial',type:'Video and text',group:'main',url:'https://www.codewithharry.com/tutorial/overview/cplusplus-overview',use:'Another beginner explanation for a topic after trying the lesson here.'},
  {name:'LeetCode Programming Skills',type:'Practice path',group:'main',url:'https://leetcode.com/studyplan/programming-skills/',use:'Short implementation practice after basic C++ syntax feels comfortable.'},
  {name:'NeetCode 250',type:'DSA practice',group:'main',url:'https://neetcode.io/practice/practice/neetcode250',use:'Beginner-friendly algorithm problems; begin with a few easy ones after the C++ foundations.'},
  {name:'Striver A2Z',type:'DSA roadmap',group:'main',url:'https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet',use:'Learn one pattern at a time, then derive and practise variations rather than clearing a checklist.'},
  {name:'Abdul Bari: Introduction to Algorithms',type:'Theory video',group:'additional',url:'https://www.youtube.com/watch?v=0IAPZzGSbME',use:'Algorithm foundations and intuition when you want a deeper explanation.'},
  {name:'LeetCode Problemset',type:'Practice platform',group:'additional',url:'https://leetcode.com/problemset/',use:'Choose a few easy or medium problems after learning the matching pattern.'},
  {name:'Code360 Problem of the Day',type:'Practice platform',group:'additional',url:'https://www.naukri.com/code360/problem-of-the-day',use:'An occasional extra prompt to apply a pattern independently.'},
  {name:'C++ & OOP First-Year Crash Course',type:'Exam reference',group:'main',url:'https://adityogi.github.io/learn-cpp-oops/',use:'OOP review and exam-style revision alongside the first-year C++ mock.'},
  {name:'LeetCode 75',type:'Later practice',group:'additional',url:'https://leetcode.com/studyplan/leetcode-75/',use:'Interview patterns after initial DSA lessons and easy problems.'},
  {name:'cppreference',type:'Language reference',group:'additional',url:'https://en.cppreference.com/w/cpp',use:'Look up exact C++ library behavior when you need it.'},
  {name:'C++: The Complete Reference, Herbert Schildt',type:'Book reference',group:'additional',url:'https://www.mheducation.com/highered/mhp/product/c-complete-reference-4th-edition.html',use:'Supplemental reference. The publisher lists this edition as 2002, so use current material for modern C++.'},
  {name:'RVCE Coding Bootkit',type:'Coding Club',group:'additional',url:'https://github.com/codingclubrvce/RVCE-Coding-Bootkit',use:'Club resources, DSA sheets, and competitive programming links.'},
  {name:'Coding Club CP roadmap',type:'Local roadmap',group:'additional',path:'content/library/coding-club/cp_roadmap_coding_club_RVCE.html',use:'A broader view of algorithms, contests, and later topics.'},
  {name:'Placement Prep',type:'Coding Club',group:'additional',url:'https://github.com/codingclubrvce/Placement_Prep',use:'Interview and placement preparation ideas for later stages.'},
  {name:'Overnight Hackathon',type:'Coding Club',group:'additional',url:'https://github.com/codingclubrvce/overnight-hackthon-2025',use:'Future project inspiration and demo structure.'},
  {name:'Coding Club profile',type:'Coding Club',group:'additional',url:'https://github.com/codingclubrvce/codingclubrvce',use:'Club learning culture and project context.'},
  {name:'AI-ML-101',type:'Coding Club',group:'additional',url:'https://github.com/codingclubrvce/AI-ML-101',use:'Optional project direction after the core path.'},
  {name:'Archived club website',type:'Coding Club',group:'additional',url:'https://github.com/codingclubrvce/codingclubrvce.github.io',use:'Historical club context and design reference.'}
];
