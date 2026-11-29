// Comprehensive mixed-format quizzes (MCQ, Fill-in-the-Blank, True/False) for all 36 lessons.
// Answer indexes are zero-based for MCQs. FIB answers accept normalized variants. TF answers are booleans.

const mcq = (prompt, options, answer, explanation) => ({type:'mcq', prompt, options, answer, explanation});
const fib = (prompt, answer, hint, explanation) => ({type:'fib', prompt, answer: Array.isArray(answer) ? answer : [answer], hint, explanation});
const tf = (prompt, answer, explanation) => ({type:'tf', prompt, answer, explanation});

export const cppQuizzes = {
  1: [
    mcq('Which function serves as the mandatory entry point where a standalone C++ program starts executing?', ['start()', 'main()', 'cout()', '#include'], 1, 'Every standalone C++ executable begins execution inside main().'),
    mcq('What will happen if you write:\ncout << "Hi" << "\\n"\nreturn 0;\n(without a semicolon after "\\n")', ['It prints Hi and returns 0', 'The compiler rejects it with a syntax error', 'It prints Hi twice'], 1, 'C++ statements must terminate with a semicolon (;). Omitting it causes a compile-time syntax error.'),
    mcq('What is the exact output of:\ncout << "A" << "B" << "\\n" << "C";', ['A B C', 'AB followed by C on the next line', 'ABC on one line'], 1, '"A" and "B" print consecutively without spaces, "\\n" starts a new line, and "C" prints on the second line.'),
    mcq('Why do we write #include <iostream> at the top of hello.cpp?', ['It speeds up the CPU', 'It imports definitions for console I/O streams like cout and cin', 'It declares the main() function'], 1, 'The <iostream> header provides std::cout, std::cin, and stream operators.'),
    fib('The insertion operator used with cout to send output to the screen is _____.', ['<<'], 'Two angle brackets pointing left toward cout.', 'cout << value inserts data into the output stream.'),
    fib('To start a new line inside a string literal without std::endl, use the escape sequence _____.', ['\\n', 'endl'], 'Backslash followed by n.', '"\\n" outputs a newline character cleanly without forcing an unnecessary stream flush.'),
    fib('The keyword statement `return _____;` at the end of main() tells the OS the program succeeded.', ['0'], 'A single digit representing zero errors.', 'Returning 0 from main() indicates successful termination.'),
    tf('C++ is case-sensitive, so Main() and main() refer to two completely different identifiers.', true, 'C++ distinguishes uppercase and lowercase letters; Main() will not be recognized as the program entry point.'),
    tf('Single quotes like \'Hello\' are valid in C++ for multi-character strings.', false, 'Single quotes are only for single characters like \'H\'. Multi-character strings require double quotes: "Hello".')
  ],
  2: [
    mcq('What does this code print?\nint a = 7, b = 2;\ncout << a / b << " " << a % b;', ['3.5 1', '3 1', '3 0'], 1, 'Both a and b are integers, so a / b performs integer division (3) and a % b gives the remainder (1).'),
    mcq('What happens when you run:\ndouble price = 9.99;\nint whole = price;\ncout << whole;', ['Prints 10 (rounded)', 'Prints 9 (truncated)', 'Compiler refuses to compile'], 1, 'Assigning a floating-point number to an int truncates the fractional part toward zero, yielding 9.'),
    mcq('Suppose the user types `12 25` and presses Enter. What does `cin >> x >> y;` store?', ['x = 12, y = 25', 'x = 1225, y = 0', 'x = "12 25"'], 0, 'Chained >> skips whitespace between tokens, reading 12 into x and 25 into y.'),
    mcq('Which expression evaluates to 3.5 in C++?', ['7 / 2', '7.0 / 2', '(int)7 / 2'], 1, 'Making at least one operand a double (7.0) triggers floating-point division instead of integer division.'),
    fib('To read keyboard input into a variable named `score`, write `_____ >> score;`.', ['cin', 'std::cin'], 'Character input stream.', 'cin >> score extracts the next input token into score.'),
    fib('If you want `x` to store decimal values like -4.25, declare it with type _____.', ['double', 'float'], 'Standard double-precision floating-point keyword.', 'double stores decimal numbers with high precision.'),
    fib('In `int count;`, declaring a local variable without `= 0` leaves it holding an unpredictable _____ value.', ['garbage', 'uninitialized', 'random'], 'Leftover bits in memory.', 'Uninitialized local built-in variables contain indeterminate (garbage) values.'),
    tf('Using an uninitialized local `int` variable automatically defaults its value to 0.', false, 'Local primitive variables in C++ are NOT zero-initialized automatically; reading them causes undefined behavior.'),
    tf('The extraction operator `>>` points in the direction data flows: from `cin` into the variable.', true, 'Think of `cin >> x` as data flowing from the input stream into `x`, and `cout << x` as data flowing from `x` to output.')
  ],
  3: [
    mcq('What does this print when `x = 10`?\nif (x > 5) cout << "A";\nelse if (x > 8) cout << "B";\nelse cout << "C";', ['AB', 'A', 'B'], 1, 'In an if / else if / else ladder, only the FIRST true branch executes. Because x > 5 is true, it prints "A" and skips the rest.'),
    mcq('Spot the bug:\nint n = 0;\nif (n = 5) cout << "Five";', ['Does not compile', 'Assigns 5 to n instead of comparing, so "Five" always prints', 'Prints nothing because n started at 0'], 1, '= is assignment, not equality! The assignment evaluates to 5 (non-zero = true), so the branch always runs.'),
    mcq('Which condition checks if `age` is strictly between 13 and 19 (inclusive)?', ['13 <= age <= 19', 'age >= 13 && age <= 19', 'age >= 13 || age <= 19'], 1, 'In C++, chained comparisons like 13 <= age <= 19 do NOT work as expected mathematically; combine two checks with &&.'),
    mcq('What does `!(4 == 4 || 2 > 9)` evaluate to?', ['true', 'false', 'Compile error'], 1, '4 == 4 is true, so (4 == 4 || 2 > 9) evaluates to true; applying ! flips true to false.'),
    fib('To test whether two values `a` and `b` are NOT equal, write `a _____ b`.', ['!='], 'Exclamation mark followed by equals sign.', '!= evaluates to true when the operands differ.'),
    fib('The operator `&&` evaluates to true only when _____ conditions are true.', ['both', 'all', 'two'], 'Logical AND.', 'Logical AND (&&) requires both the left and right expressions to be true.'),
    fib('To check if integer `n` is divisible by 3, write `n % 3 == _____`.', ['0'], 'Remainder when evenly divisible.', 'A remainder of 0 from n % 3 means 3 divides n cleanly.'),
    tf('Writing `if (13 <= age <= 19)` in C++ properly checks whether `age` is in the range 13 to 19.', false, 'C++ evaluates `(13 <= age) <= 19`, comparing a boolean (0 or 1) to 19—which is ALWAYS true! Always write `age >= 13 && age <= 19`.'),
    tf('An `if` statement can exist on its own without an `else` block.', true, 'The `else` clause is completely optional when no fallback action is needed.')
  ],
  4: [
    mcq('How many lines does this loop print?\nfor (int i = 2; i <= 10; i += 2) cout << i << "\\n";', ['4', '5', '6'], 1, 'i takes values 2, 4, 6, 8, 10—a total of 5 iterations before i becomes 12.'),
    mcq('What happens when you run:\nfor (int i = 5; i >= 0; i++) cout << i;', ['Prints 5 down to 0', 'Infinite loop (never stops cleanly)', 'Runs 0 times'], 1, 'Starting at 5 and incrementing with i++ keeps i >= 0 true (until signed overflow/crash), creating an infinite loop bug.'),
    mcq('What does `total` equal after:\nint total = 0;\nfor (int i = 1; i < 5; i++) total += i;', ['10', '15', '5'], 0, 'Because the condition is i < 5 (strict), i takes 1, 2, 3, 4. Their sum is 1 + 2 + 3 + 4 = 10.'),
    mcq('When should you prefer a `while` loop over a `for` loop?', ['When you know the exact iteration count upfront', 'When the loop stops based on a dynamic condition (e.g. until input ends or n > 0)', 'Never; while loops are slower'], 1, 'while loops express condition-driven repetition cleanly (such as processing digits while n > 0).'),
    fib('Skipping 1 iteration out of a loop because you wrote `<` instead of `<=` is called an _____-by-one error.', ['off'], 'Three-letter word: ___ -by-one.', 'Off-by-one errors happen when loop boundaries are off by 1 iteration.'),
    fib('The statement that exits the enclosing loop immediately is _____.', ['break'], '5-letter keyword.', 'break jumps out of the innermost loop right away.'),
    fib('To skip only the rest of the CURRENT iteration and jump to the next check, use _____.', ['continue'], 'Opposite of stopping.', 'continue skips the remaining body of the current pass and proceeds to the update/condition.'),
    tf('The loop `for (int i = 10; i < 10; i++)` executes its body once before checking the condition.', false, 'A `for` loop checks its condition BEFORE each iteration. Because 10 < 10 is false initially, the body runs 0 times.'),
    tf('`for (int i = 0; i < n; i++)` and `for (int i = 1; i <= n; i++)` execute the same number of iterations (`n`).', true, 'The first covers 0..n-1 and the second covers 1..n; both execute n times for n >= 0.')
  ],
  5: [
    mcq('What does this code print?\nint bump(int x) { x += 10; return x; }\nint main() { int a = 5; cout << bump(a) << " " << a; }', ['15 15', '15 5', '5 5'], 1, 'Pass-by-value copies 5 into x. bump returns 15, while the caller\'s variable a remains 5.'),
    mcq('Why won\'t `int x = greet();` compile if `greet()` is declared `void greet()`?', ['greet needs at least one parameter', 'A void function produces no return value to assign', 'Function calls cannot initialize variables'], 1, 'void functions return nothing, so their call expression cannot be assigned to an int.'),
    mcq('What happens after `return 42;` executes inside a function?', ['Execution continues to the next line in that function', 'The function stops immediately and hands 42 to the caller', 'The whole program exits'], 1, 'return terminates the current function immediately (only returning from main() exits the program).'),
    mcq('In `double area(double r)`, what is `r` called?', ['A parameter', 'An argument', 'A return type'], 0, 'r is a formal parameter in the function definition; the value passed at the call site (like 3.0) is the argument.'),
    fib('A function that performs an action without returning a value uses the return type _____.', ['void'], '4-letter keyword meaning "no value."', 'void signals that the function returns nothing.'),
    fib('In `int add(int a, int b)`, `a` and `b` are called _____, while in `add(3, 4)`, `3` and `4` are arguments.', ['parameters', 'parameter'], 'Plural or singular of the placeholder variable.', 'Parameters are the named variables listed in a function\'s signature.'),
    fib('When a function solves a smaller copy of itself by calling itself, it uses _____.', ['recursion'], 'Noun form of recursive.', 'Recursion happens when a function invokes itself toward a base case.'),
    tf('Every C++ function must take at least one parameter.', false, 'Zero-parameter functions like `int main()` or `void printMenu()` are completely valid.'),
    tf('Breaking repeated logic into small functions makes bugs easier to isolate and test.', true, 'Single-purpose functions can be tested independently without duplicating code.')
  ],
  6: [
    mcq('The compiler outputs 18 errors starting on line 4 and running through line 30. What is the smartest action?', ['Read and fix the very first error on line 4, then recompile', 'Fix the last error on line 30 first', 'Delete lines 4 to 30'], 0, 'A single syntax mistake (like a missing semicolon or brace) often cascades into dozens of downstream compiler errors.'),
    mcq('Your code compiles with zero warnings and finishes normally, yet prints `10` instead of `15`. Which category of bug is this?', ['Compile-time syntax error', 'Runtime segmentation fault', 'Logic error'], 2, 'The syntax is valid and nothing crashed, so your algorithm\'s logic produced the wrong result.'),
    mcq('Why is testing with a tiny 3-element input better than debugging on a 1,000-element input?', ['The compiler runs slower on large inputs', 'You can trace every variable step by hand and pinpoint the exact wrong iteration', 'Small inputs ignore compiler warnings'], 1, 'A minimal reproducible case exposes the first diverging step immediately.'),
    mcq('Which print statement gives the clearest debugging signal inside a loop?', ['cout << "here\\n";', 'cout << "i=" << i << " sum=" << sum << "\\n";', 'cout << 1;'], 1, 'Printing variable names and values shows exactly how state changes on every iteration.'),
    fib('Explaining what each line of code actually does aloud to spot flawed assumptions is called _____ duck debugging.', ['rubber'], 'A classic yellow bath toy.', 'Rubber duck debugging forces you to examine what your code really says rather than what you meant.'),
    fib('Dividing by zero or accessing memory outside an array causes a _____ error.', ['runtime', 'run-time'], 'Occurs while the program is running.', 'Runtime errors happen during execution after successful compilation.'),
    fib('A bug where the program runs to completion without crashing but outputs the wrong answer is a _____ error.', ['logic', 'logical'], 'Not syntax, not runtime.', 'Logic errors stem from a flaw in your reasoning or formula.'),
    tf('A program that compiles cleanly with zero errors is guaranteed to pass all test cases.', false, 'Compilation only checks grammar and types; it cannot catch logic errors like off-by-one bounds or wrong formulas.'),
    tf('Changing five lines at once before re-testing makes it harder to tell which change fixed or broke the program.', true, 'Changing one hypothesis at a time keeps debugging controlled and predictable.')
  ],
  7: [
    mcq('Given `vector<int> v = {10, 20, 30, 40};`, what is `v[v.size() - 1]`?', ['30', '40', 'Undefined behavior'], 1, 'v.size() is 4, so v.size() - 1 is index 3, which holds the last element 40.'),
    mcq('You want to double every element inside `vector<int> a` using a range-based loop. Which works?', ['for (int x : a) x *= 2;', 'for (int& x : a) x *= 2;', 'for (const int& x : a) x *= 2;'], 1, 'Without `&`, `x` is a copy and `a` stays unchanged. Using `int& x` modifies elements in place.'),
    mcq('What bug hides in:\nint best = 0;\nfor (int x : a) if (x > best) best = x;\nwhen `a = {-5, -2, -9}`?', ['It crashes on negative numbers', 'It prints 0 instead of -2 because best started at 0', 'It skips the last element'], 1, 'Starting best at 0 fails when all elements are negative; always initialize best = a[0].'),
    mcq('What is the risk of `for (int i = 0; i <= v.size(); i++)`?', ['Skips index 0', 'Reads one element past the end (out-of-bounds undefined behavior)', 'Runs backwards'], 1, 'Valid indexes are 0 through v.size() - 1; using `<=` accesses v[v.size()], which is out of bounds.'),
    fib('To append the value 99 to the end of vector `v`, call `v._____(99);`.', ['push_back', 'emplace_back'], 'Adds an item at the back.', 'push_back grows the vector by one and places the new element at the end.'),
    fib('The valid indices of a non-empty vector `v` run from `0` through `v.size() - _____`.', ['1'], 'Because indexing is zero-based.', 'A vector of size n has indices 0, 1, ..., n - 1.'),
    fib('`vector<int> a(5, -1);` creates 5 integers, each initialized to _____.', ['-1'], 'The second constructor argument sets the fill value.', 'The two-argument vector constructor sets size and initial value for every element.'),
    tf('Unlike raw C-style arrays `int a[5]`, a `std::vector` knows its own length via `.size()` and can grow at runtime.', true, 'std::vector tracks its size dynamically and manages memory automatically.'),
    tf('Accessing `v[v.size()]` safely returns 0 in C++.', false, 'Out-of-bounds access with `[]` is undefined behavior—it does NOT return 0 safely.')
  ],
  8: [
    mcq('What happens if you run:\nint n; string line;\ncin >> n;\ngetline(cin, line);\nwith input:\n3\nhello world', ['line becomes "hello world"', 'line becomes "" (empty) because of the leftover newline after 3', 'Compile error'], 1, 'cin >> n leaves the newline after 3 in the buffer, so getline immediately reads an empty line unless you call cin.ignore() first.'),
    mcq('What does this print?\nstring s = "dsa";\ns[0] = \'D\';\ncout << s.substr(0, 2);', ['Ds', 'Dsa', 'sa'], 0, 's becomes "Dsa", and substr(0, 2) takes 2 characters starting at index 0: "Ds".'),
    mcq('Which expression checks if character `c` is a lowercase English letter?', ['c >= \'a\' && c <= \'z\'', 'c >= 0 && c <= 9', 'c == "a"'], 0, 'Lowercase ASCII letters \'a\' through \'z\' are contiguous, so range comparison checks lowercase letters cleanly.'),
    mcq('What does `s.find("cat")` return when `"cat"` is NOT inside `string s`?', ['-1 as an int', 'string::npos', '0'], 1, 'string::find returns the special constant string::npos when the substring does not occur.'),
    fib('To read an entire line including spaces into `string line`, call `_____(cin, line);`.', ['getline'], 'Reads up to the newline character.', 'getline(cin, line) preserves spaces unlike `cin >> line`.'),
    fib('To extract 3 characters starting at index 2 of `string s`, call `s._____(2, 3)`.', ['substr'], 'Short for substring.', 's.substr(pos, len) returns a substring of length len beginning at index pos.'),
    fib('In ASCII, uppercase `\'A\'` has code 65 and lowercase `\'a\'` has code 97, a difference of _____.', ['32'], '97 - 65.', 'Every lowercase letter is 32 higher than its corresponding uppercase ASCII letter.'),
    tf('`cin >> s` stops reading as soon as it hits whitespace such as a space or newline.', true, 'The stream extraction operator >> reads a single whitespace-delimited word.'),
    tf('Comparing `"Zoo" < "apple"` in C++ evaluates to false because Z comes after a in the alphabet.', false, 'In ASCII, all uppercase letters (65–90) come BEFORE lowercase letters (97–122), so "Zoo" < "apple" is actually true!')
  ],
  9: [
    mcq('What does this output?\nvoid swapBad(int a, int b) { int t = a; a = b; b = t; }\nint main() { int x = 2, y = 7; swapBad(x, y); cout << x << " " << y; }', ['7 2', '2 7', 'Compile error'], 1, 'swapBad takes parameters by value (copies), so x and y in main remain 2 and 7.'),
    mcq('Which parameter signature lets a function read a 100,000-element vector fast WITHOUT copying it and WITHOUT allowing edits?', ['vector<int> v', 'vector<int>& v', 'const vector<int>& v'], 2, 'const reference avoids copying the vector while guaranteeing the function cannot modify it.'),
    mcq('Given `int x = 10; int& r = x; int* p = &x;`, which updates `x` to 20?', ['p = 20;', '*p = 20; (or r = 20;)', '&r = 20;'], 1, 'r is an alias for x (`r = 20`), and *p dereferences pointer p (`*p = 20`). Assigning `p = 20` wouldn\'t compile.'),
    mcq('Why is a reference safer than a raw pointer for beginners?', ['References cannot be null and must bind to an existing object when created', 'References work only with strings', 'References delete memory automatically'], 0, 'A reference is always bound to a valid object at initialization and needs no dereferencing operator.'),
    fib('In `void inc(int& n)`, the symbol _____ tells C++ to pass `n` by reference.', ['&', 'ampersand'], 'Placed after the type name.', 'The ampersand (&) makes n an alias to the caller\'s variable.'),
    fib('The operator `*` before a pointer variable (like `*ptr`) is called the _____ operator and reads the value at that address.', ['dereference', 'indirection'], 'Accesses what the pointer points to.', 'Dereferencing `*ptr` accesses the object stored at the memory address held by `ptr`.'),
    fib('A pointer that explicitly points to no object should be initialized to _____.', ['nullptr'], 'Modern C++ null pointer keyword.', 'Using nullptr avoids uninitialized dangling pointers.'),
    tf('Once a reference `int& r = a;` is bound to `a`, executing `r = b;` makes `r` point to variable `b` instead.', false, 'References cannot be rebound! `r = b;` assigns b\'s VALUE into `a` (since `r` is `a`).'),
    tf('Passing large objects like `string` or `vector` by `const T&` avoids expensive memory copies.', true, 'Passing by const reference passes only a reference under the hood (O(1)) instead of cloning all elements.')
  ],
  10: [
    mcq('Why do well-designed C++ classes keep data members `private`?', ['So private members run faster on the CPU', 'To protect invariants and control state changes through public methods', 'Because C++ forbids public variables'], 1, 'Encapsulation prevents external code from putting an object into an invalid state (like a negative balance).'),
    mcq('What does `const` at the end of `int get() const { return value; }` guarantee?', ['The returned integer cannot be stored', 'Calling get() will not modify any member variable of the object', 'The class can only have one instance'], 1, 'Marking a member function `const` lets callers invoke it on const objects and documents read-only behavior.'),
    mcq('What is wrong with this class?\nclass Box {\n  int w;\npublic:\n  Box(int x) : w(x) {}\n}', ['Constructors cannot have parameters', 'Missing semicolon after the closing brace `};`', 'Private members must come after public'], 1, 'Every C++ class/struct definition must end with `};`.'),
    mcq('If you create `Counter a, b;` and call `a.add(); a.add(); b.add();`, what are `a.get()` and `b.get()`?', ['3 and 3', '2 and 1', '2 and 0'], 1, 'Each object instance maintains its own separate copy of non-static member variables.'),
    fib('A special member function with the same name as the class that initializes a new object is called a _____.', ['constructor'], 'Constructs the object.', 'Constructors run automatically when an object is instantiated.'),
    fib('Inside a class, members declared before any access specifier (`public:` / `private:`) default to _____.', ['private'], 'In `class` (unlike `struct`), the default visibility is hidden.', 'Class members are private by default unless explicitly marked public.'),
    fib('A class is the _____, whereas an object is a concrete instance built from it.', ['blueprint', 'template', 'type'], 'Think architectural plan.', 'A class defines structure and behavior; objects are individual instances created from it.'),
    tf('In C++, the only default visibility difference between `struct` and `class` is that `struct` members default to `public` while `class` members default to `private`.', true, 'Both can have methods, constructors, and access specifiers; only the default access differs.'),
    tf('All objects created from the same class automatically share the exact same member values.', false, 'Each object gets its own copy of instance data unless a member is explicitly declared `static`.'),
    mcq('A Phone contains a Battery object. Which relationship is this?', ['Composition (has-a)', 'Inheritance (is-a)', 'Function overloading'], 0, 'Phone has a Battery, so composition models ownership directly.'),
    mcq('Why mark a base-class method `virtual` when derived classes override it?', ['To make the method private', 'To dispatch through a base reference or pointer using the actual object type', 'To run the method twice'], 1, 'Virtual dispatch selects the derived override when calling through a base reference or pointer.'),
    mcq('What does `override` on a derived method help the compiler check?', ['That the method really overrides a virtual base method', 'That the method runs faster', 'That the class has no constructor'], 0, 'A mismatched signature becomes a compile error instead of silently creating a different method.'),
    tf('A polymorphic base class should normally have a virtual destructor if objects may be deleted through base pointers.', true, 'A virtual destructor ensures derived cleanup runs when deleting through a base pointer.')
  ],
  11: [
    mcq('You need to sort `vector<int> v` in DESCENDING order. Which call is valid?', ['sort(v.begin(), v.end(), greater<int>());', 'sort(v);', 'v.sort();'], 0, 'std::sort takes begin and end iterators and an optional comparator like greater<int>().'),
    mcq('You need fast O(1) average lookup by key and do NOT care about key order. Which STL container fits best?', ['vector<pair<K,V>>', 'map<K,V>', 'unordered_map<K,V>'], 2, 'unordered_map uses hashing for O(1) average lookup; map uses a balanced tree at O(log n).'),
    mcq('What does `sort(a.begin(), a.begin() + 3)` do on `a = {9, 4, 7, 1, 2}`?', ['Sorts the entire vector', 'Sorts only the first 3 elements → {4, 7, 9, 1, 2}', 'Throws an out-of-range exception'], 1, 'STL ranges [first, last) are half-open: a.begin() + 3 stops before index 3, sorting indices 0, 1, 2.'),
    mcq('Which header is required for `std::sort`, `std::reverse`, and `std::min_element`?', ['<vector>', '<algorithm>', '<iostream>'], 1, 'Standard algorithms like sort, reverse, count, and find live in <algorithm>.'),
    fib('To keep only unique elements automatically sorted in ascending order, use the STL container `std::_____`.', ['set'], '3-letter sorted container.', 'std::set stores unique keys in sorted order with O(log n) lookup and insertion.'),
    fib('The half-open range passed to `std::sort` for a whole vector `v` is `(v._____(), v.end())`.', ['begin'], 'Iterator to the first element.', 'v.begin() points to element 0 and v.end() points one past the last element.'),
    fib('To reverse the order of all elements in vector `v`, call `std::_____(v.begin(), v.end())`.', ['reverse'], 'Flips the sequence in place.', 'std::reverse swaps elements from both ends in O(n) time.'),
    tf('`std::sort` guarantees that equal elements stay in their original relative order.', false, 'std::sort is NOT stable. When relative order of ties matters, use `std::stable_sort`.'),
    tf('`std::map` keeps its keys sorted at all times and performs lookups in O(log n) worst-case time.', true, 'std::map is typically implemented as a red-black tree, giving O(log n) lookup and ordered iteration.')
  ],
  12: [
    mcq('What is the time complexity of this code?\nfor (int i = 0; i < n; i++)\n  for (int j = 0; j < 100; j++) sum++;', ['O(n²)', 'O(n)', 'O(100^n)'], 1, 'The inner loop always runs a constant 100 times regardless of n, so total operations are 100n = O(n).'),
    mcq('A problem has constraint `n <= 200,000` and a 1-second time limit (~10⁸ ops). Which solution is most likely to Time Limit Exceed?', ['O(n)', 'O(n log n)', 'O(n²)'], 2, 'For n = 2×10⁵, n² = 4×10¹⁰ operations—far too slow for 1 second. O(n log n) is only ~3.5×10⁶ ops.'),
    mcq('What is the Big-O of running `sort(a.begin(), a.end())` followed by a single `for` loop over `a`?', ['O(n²)', 'O(n log n)', 'O(n)'], 1, 'O(n log n) + O(n) simplifies to the dominant term O(n log n).'),
    mcq('Which loop has O(log n) time complexity?', ['for (int i = 0; i < n; i += 2)', 'for (int i = 1; i < n; i *= 2)', 'for (int i = 0; i < n; i++)'], 1, 'Doubling i each iteration reaches n in log₂(n) steps, giving O(log n).'),
    fib('In Big-O notation, `O(5n² + 20n + 9)` simplifies to _____.', ['O(n²)', 'O(n^2)', 'n^2', 'n²'], 'Keep only the highest-order term without constants.', 'Big-O drops constant coefficients and lower-order terms, leaving O(n²).'),
    fib('Reading `v[k]` from a `std::vector` by index takes _____ time.', ['O(1)', 'constant'], 'Does not depend on vector size.', 'Random access in contiguous memory computes the address directly in O(1) time.'),
    tf('If `n <= 15`, even an O(2ⁿ) exponential backtracking solution can comfortably run in under a second.', true, '2¹⁵ = 32,768—tiny for a modern CPU! Small constraints often signal exponential search.'),
    tf('O(n log n) is always slower than O(n²) even for large `n = 100,000`.', false, 'O(n log n) grows dramatically slower than O(n²); at n=100,000, n log₂ n ≈ 1.7M vs n² = 10B.'),
    tf('Before trying to optimize, writing or tracing a simple brute-force approach helps verify your understanding of the problem.', true, 'Starting with brute force makes edge cases and repeated work obvious before optimizing.')
  ]
};

export const dsaQuizzes = {
  13: [
    mcq('After sorting `vector<int> a`, how do you find the smallest difference between ANY two elements in the array?', ['Check every pair in O(n²)', 'Compare adjacent elements `a[i+1] - a[i]` in O(n)', 'Take `a[n-1] - a[0]`'], 1, 'Once sorted, the closest pair of values must sit right next to each other, reducing the check from O(n²) to O(n).'),
    mcq('You need to return the ORIGINAL indices of the two smallest numbers after sorting. What should you sort?', ['Sort the values directly in-place', 'Sort pairs `{value, originalIndex}` or sort an index array', 'Use std::reverse'], 1, 'Sorting values alone loses original positions; pairing each value with its index preserves where it came from.'),
    mcq('What does a custom comparator `bool cmp(int a, int b)` tell `std::sort`?', ['Whether a equals b', 'Whether `a` must come strictly BEFORE `b`', 'Whether to swap a and b always'], 1, 'A strict weak ordering comparator returns true iff its first argument belongs before the second.'),
    mcq('What is the combined complexity of sorting `n` integers and scanning them once to remove duplicates?', ['O(n)', 'O(n log n)', 'O(n²)'], 1, 'Sorting takes O(n log n) and the linear scan takes O(n); the dominant term is O(n log n).'),
    fib('To preserve the original relative order of elements that compare equal while sorting, use `std::_____`.', ['stable_sort'], 'Has "stable" in the name.', 'std::stable_sort keeps equal elements in their original input order.'),
    fib('After sorting an array ascending, the median of an odd-length array `a` of size `n` is at `a[_____]`.', ['n / 2', 'n/2'], 'The middle zero-based index.', 'Integer division n / 2 lands right on the middle index of an odd-length vector.'),
    tf('A custom comparator `return a <= b;` is safe for `std::sort`.', false, 'Using `<=` violates strict weak ordering (cmp(x, x) must be FALSE!) and can crash std::sort. Always use `<` or `>`.'),
    tf('Sorting first often lets you convert an O(n²) pair-checking problem into O(n log n).', true, 'Sorted order unlocks binary search, two pointers, and neighbor checks.')
  ],
  14: [
    mcq('Why write `int mid = l + (r - l) / 2;` instead of `(l + r) / 2`?', ['It executes fewer CPU instructions', 'It avoids signed integer overflow when `l + r` exceeds INT_MAX', 'It rounds up instead of down'], 1, 'If l and r are both near 2×10⁹, l + r overflows 32-bit int; l + (r - l) / 2 never exceeds max(l, r).'),
    mcq('In standard binary search `while (l <= r)`, if `a[mid] < target`, how do you update the bounds?', ['r = mid - 1', 'l = mid + 1', 'l = mid'], 1, 'Because a[mid] is strictly less than target (and array is ascending), target cannot be at or left of mid, so search [mid + 1, r].'),
    mcq('Tracing target `7` in `[1, 3, 5, 7, 9]` with `l=0, r=4`, what values does `mid` take?', ['2 then 3', '2 then 4 then 3', '1 then 3'], 0, 'First mid=(0+4)/2=2 (a[2]=5 < 7 -> l=3); second mid=3+(4-3)/2=3 (a[3]=7 -> found!).'),
    mcq('When can you apply "binary search on the answer"?', ['Whenever the input array is unsorted', 'Whenever feasibility is monotonic (false...false, true...true) and easy to check', 'Only on linked lists'], 1, 'Monotonicity ("if speed X works, any faster speed works") lets you binary search the minimum/maximum valid answer.'),
    fib('At most how many comparisons does binary search need to search 1,024 sorted elements? (a power of 2)', ['10', '11'], 'log₂(1024).', '2¹⁰ = 1024, so halving the space takes ~10 steps.'),
    fib('In C++ `<algorithm>`, the function `std::_____(begin, end, x)` returns an iterator to the first element `>= x`.', ['lower_bound'], 'Lower or upper bound?', 'lower_bound finds the first element not less than x in O(log n).'),
    tf('Binary search works correctly on an unsorted vector if you start mid in the center.', false, 'Binary search relies on sorted order to discard half the array safely; on unsorted data it can miss the target.'),
    tf('Using `l = mid` instead of `l = mid + 1` in `while (l <= r)` can trap binary search in an infinite loop.', true, 'When l == r (or r == l + 1), keeping l = mid prevents the range from shrinking.')
  ],
  15: [
    mcq('What happens when you execute `freq[42]++` on an `unordered_map<int, int> freq` that does NOT yet contain key `42`?', ['Throws an exception', 'Inserts key 42 initialized to 0, then increments it to 1', 'Returns -1'], 1, 'operator[] default-constructs missing values (0 for int) before incrementing.'),
    mcq('Why is `if (m.count(key))` safer than `if (m[key] > 0)` when checking existence?', ['m.count(key) does not silently insert a new entry into the map', 'm.count(key) sorts the map', 'm[key] returns a boolean'], 0, 'Reading m[key] inserts a key with value 0 if absent, inflating memory and m.size(). Use count() or find().'),
    mcq('How do you solve Two Sum in O(n) average time using a hash map?', ['Store every pair sum in a vector', 'For each x at index i, check if (target - x) is already in the map, then insert seen[x] = i', 'Sort the map keys'], 1, 'Checking for the complement (target - x) in O(1) avoids the O(n²) nested loop.'),
    mcq('When should you pick `std::map` instead of `std::unordered_map`?', ['When you always want O(1) lookup', 'When you need keys iterated in sorted order or guaranteed O(log n) worst case', 'When keys are integers only'], 1, 'std::map guarantees O(log n) even on adversarial hash inputs and maintains sorted key order.'),
    fib('In `unordered_map`, average-case lookup, insertion, and deletion run in _____ time.', ['O(1)', 'constant'], 'Does not depend on map size on average.', 'Hash tables compute a bucket index directly for O(1) average operations.'),
    fib('To remove key `k` from an `unordered_map m`, call `m._____(k);`.', ['erase'], '5-letter method name.', 'm.erase(k) removes the entry with key k if it exists.'),
    tf('`unordered_map` iterates over its keys in sorted ascending order.', false, 'unordered_map stores elements in hash buckets with arbitrary order; use std::map for sorted order.'),
    tf('Checking `m.find(k) != m.end()` avoids inserting `k` if it is not present.', true, 'Unlike `m[k]`, `find(k)` performs a read-only lookup.')
  ],
  16: [
    mcq('Given `a = {2, 4, 1, 3, 6}` and prefix array `p = {0, 2, 6, 7, 10, 16}`, what is the sum of indices `1..3` inclusive?', ['8', '10', '6'], 0, 'sum(1..3) = p[4] - p[1] = 10 - 2 = 8 (which equals 4 + 1 + 3).'),
    mcq('Why do we usually declare prefix sum arrays as `vector<long long>` even when input values fit in `int`?', ['long long is faster to allocate', 'Sums of up to 10⁵ ints can easily exceed the 32-bit int limit (2.14×10⁹)', 'int arrays cannot be size n+1'], 1, 'Even if each element <= 10⁹, summing many elements quickly overflows 32-bit int.'),
    mcq('Why is a 1D prefix sum array NOT ideal if values in the array are constantly updated between queries?', ['Rebuilding the prefix array takes O(n) per update', 'Prefix sums only work on sorted arrays', 'Subtraction does not work after updates'], 0, 'Prefix sums assume a static array; frequent updates call for a Fenwick tree or segment tree instead.'),
    mcq('What does `p[r + 1] - p[l]` compute when `p[0] = 0` and `p[i] = sum(a[0..i-1])`?', ['Sum from index l to r-1', 'Sum from index l to r inclusive', 'Sum from index l+1 to r'], 1, 'p[r+1] sums 0..r and p[l] sums 0..l-1, so subtracting leaves exactly l..r.'),
    fib('Setting `p[0] = _____` avoids a special-case `if (l == 0)` branch during queries.', ['0'], 'Sum of zero elements.', 'The empty prefix has sum 0, making p[r+1] - p[0] work seamlessly when l = 0.'),
    fib('After building prefix sums in O(n), each range sum query runs in _____ time.', ['O(1)', 'constant'], 'Just one subtraction.', 'One array subtraction p[r+1] - p[l] takes constant O(1) time.'),
    tf('For an array of length `n`, using a prefix array of size `n + 1` helps prevent off-by-one bugs.', true, 'Index 0 represents the empty prefix, so p[i] cleanly equals the sum of the first i elements.'),
    tf('Prefix sums can only compute sums and never XOR over a range.', false, 'Any invertible associative operation (like XOR, where `xor[r+1] ^ xor[l]` cancels out 0..l-1) works just like addition!')
  ],
  17: [
    mcq('Given sorted array `a = {1, 2, 4, 7, 11}` and `target = 9`, `l=0, r=4` has `a[0]+a[4] = 12`. What does two pointers do next?', ['Moves l right to 1', 'Moves r left to 3', 'Stops and prints NO'], 1, '12 is greater than target 9; since a is sorted, only decreasing r can lower the sum.'),
    mcq('Why does the loop condition use `while (l < r)` instead of `while (l <= r)` when finding a pair of DISTINCT positions?', ['A single position cannot pair with itself (l must not equal r)', 'a[l] would overflow', 'It saves 100 steps'], 0, 'When l == r, both pointers refer to the same element rather than two distinct elements.'),
    mcq('What is the total time complexity of converging two pointers (`l` starts at 0, `r` starts at n-1)?', ['O(n²)', 'O(n)', 'O(log n)'], 1, 'Every iteration moves l right or r left by 1, so the loop executes at most n - 1 times total.'),
    mcq('Which problem can ALSO be solved with two pointers?', ['Removing duplicates in-place from a sorted array (slow/fast pointers)', 'Shortest path in a weighted graph', 'Computing factorial'], 0, 'Same-direction read/write pointers compress duplicates in O(n) time and O(1) extra space.'),
    fib('When `a[l] + a[r] < target` in an ascending array, we increment pointer _____.', ['l', 'left'], 'The left pointer moves toward larger values.', 'Increasing l picks a larger left element to raise the sum.'),
    fib('If the input array is NOT sorted and you sort it first to run two pointers, the total time complexity becomes _____.', ['O(n log n)'], 'Sorting dominates the linear pointer scan.', 'O(n log n) sort + O(n) scan = O(n log n).'),
    tf('Opposite-end two pointers (`l = 0, r = n - 1`) works on completely unsorted arrays without sorting.', false, 'Moving l or r only safely discards pairs when the array has a monotonic (sorted) order.'),
    tf('Finding a pair with target sum via two pointers uses O(1) extra space on an already-sorted array.', true, 'It only needs two integer indices l and r, unlike a hash map which uses O(n) extra memory.')
  ],
  18: [
    mcq('In a fixed-size sliding window of width `k`, when advancing the right edge to index `i` (`i >= k`), how do you update `sum`?', ['sum += a[i] - a[i - k]', 'sum += a[i] - a[i - 1]', 'Recompute the loop over k items'], 0, 'a[i] enters the right end of the window while a[i - k] falls off the left end.'),
    mcq('Given `a = {3, 1, 4, 2, 5}` and `k = 3`, what are the consecutive window sums?', ['8, 7, 11', '8, 9, 10', '4, 5, 6'], 0, 'First window [3,1,4]=8; next 8+2-3=7 [1,4,2]; next 7+5-1=11 [4,2,5].'),
    mcq('In a variable-size sliding window (`for right = 0..n-1`), why is the inner `while` loop still O(n) TOTAL across the whole run (not O(n²))?', ['The while loop runs at most once', 'left only moves forward and never resets, so left increments at most n times total', 'Compiler optimizes it away'], 1, 'Each element is added by right once and removed by left at most once—amortized O(n).'),
    mcq('Which keyword in a problem statement strongly suggests sliding window?', ['"Find any subset of elements"', '"Find the longest contiguous subarray/substring satisfying..."', '"Find the shortest path in a tree"'], 1, 'Sliding windows maintain state over a CONTIGUOUS slice of an array or string.'),
    fib('A sliding window always covers a _____ range of elements (no gaps allowed).', ['contiguous', 'continuous'], 'Adjacent elements without skipping.', 'Contiguous means all elements in the range are adjacent in memory/index.'),
    fib('To track distinct characters inside a variable sliding window over a string, pair the window with a frequency _____ or array.', ['map', 'hash map', 'unordered_map', 'table'], 'Counts how many of each character are currently inside.', 'A frequency map/array tracks character counts in O(1) as the window expands and shrinks.'),
    tf('Fixed-size sliding window takes O(n * k) time when sliding by subtracting the outgoing element and adding the incoming one.', false, 'Adding one and subtracting one per step takes O(1) per position, giving O(n) total regardless of k.'),
    tf('Variable-size sliding windows with non-negative sums work because expanding the window cannot decrease the sum and shrinking cannot increase it.', true, 'Monotonicity of window state guarantees the left pointer never needs to move backward.')
  ],
  19: [
    mcq('What happens if you omit the base case in a recursive function?', ['It returns 0 automatically', 'Infinite recursion leading to a stack overflow crash', 'The compiler adds a base case'], 1, 'Without a terminating condition, recursive calls keep pushing frames until the call stack runs out of memory.'),
    mcq('How many total calls to `f` happen when calling `f(3)` for:\nint f(int n) {\n  if (n <= 1) return 1;\n  return f(n - 1) + f(n - 2);\n}', ['3', '5', '6'], 1, 'f(3) calls f(2) and f(1); f(2) calls f(1) and f(0). Total: f(3), f(2), f(1), f(1), f(0) = 5 calls.'),
    mcq('Each active recursive call stores its local variables and return address on the _____.', ['heap', 'call stack', 'CPU register file only'], 1, 'The call stack pushes a stack frame on each call and pops it when the function returns.'),
    mcq('Which recursive base case correctly terminates `power(base, exp)` for `exp >= 0`?', ['if (exp == 0) return 1;', 'if (exp == 0) return 0;', 'if (base == 0) return 1;'], 0, 'Any number raised to the 0th power is 1; returning 0 would multiply the entire product to 0!'),
    fib('The stopping condition inside a recursive function that does NOT make another recursive call is the _____ case.', ['base'], 'Foundation of recursion.', 'Every valid recursion needs at least one base case to stop.'),
    fib('Each recursive step must move the parameters closer toward the _____ case.', ['base'], 'Prevents infinite recursion.', 'Making progress toward the base case guarantees the recursion terminates.'),
    tf('Every recursive algorithm can be rewritten iteratively using an explicit stack or loop.', true, 'The call stack is just a stack data structure; any recursion can be converted to an iterative loop.'),
    tf('Naive recursive Fibonacci (`fib(n-1) + fib(n-2)`) runs in O(n) time.', false, 'Because it recomputes identical subproblems repeatedly, naive recursive Fibonacci takes exponential O(2ⁿ) time!')
  ],
  20: [
    mcq('In backtracking, why do we execute `picked.pop_back()` right after the recursive call?', ['To sort the output', 'To undo the choice so other branches start with a clean partial state', 'To prevent memory leaks'], 1, 'Without undoing (popping), choices from one branch leak into sibling branches.'),
    mcq('How many total subsets does a set of `n = 4` distinct elements have?', ['8', '16', '24'], 1, 'Each element has 2 choices (include or exclude), yielding 2⁴ = 16 subsets.'),
    mcq('What does "pruning" mean in backtracking?', ['Deleting the base case', 'Stopping a recursive branch early as soon as you know it cannot yield a valid solution', 'Running two functions in parallel'], 1, 'Pruning skips hopeless subtrees (e.g., partial sum already exceeds target with positive numbers), dramatically cutting runtime.'),
    mcq('Difference between generating subsets and permutations of `{1, 2, 3}`?', ['Subsets care about order; permutations do not', 'Permutations arrange all elements in every order (n!); subsets pick whether to include each element (2ⁿ)', 'Both produce n² results'], 1, 'Permutations have n! orderings; subsets have 2ⁿ combinations.'),
    fib('The three core steps of backtracking inside a loop are: choose, explore, and _____.', ['undo', 'unchoose', 'backtrack', 'pop'], 'Restores state before the next option.', 'Choose an option, explore recursively, then undo the choice.'),
    fib('There are _____ permutations of 3 distinct elements.', ['6'], '3! = 3 × 2 × 1.', 'n! = 3! = 6 distinct orderings.'),
    tf('Backtracking explores a tree of decisions using depth-first search (DFS).', true, 'It follows one decision path completely before backing up to try alternative choices.'),
    tf('Passing `vector<int>` by reference without ever calling `pop_back()` is safe for generating subsets.', false, 'If shared by reference without undoing, every previously chosen element stays in the vector for all remaining branches!')
  ],
  21: [
    mcq('What happens if you dereference `curr->value` when `curr == nullptr`?', ['Returns 0', 'Segmentation fault / undefined behavior crash', 'Creates a new node'], 1, 'nullptr points to no valid node; always check `if (curr != nullptr)` before reading `curr->value` or `curr->next`.'),
    mcq('What order of steps correctly inserts `newNode` at the FRONT of a singly linked list with pointer `head`?', ['head = newNode; newNode->next = head;', 'newNode->next = head; head = newNode;', 'head->next = newNode;'], 1, 'Link newNode->next to the old head FIRST; if you overwrite head first, you lose the rest of the list!'),
    mcq('Time complexity to reach the middle (`n/2`-th) node of a singly linked list of length `n`?', ['O(1)', 'O(n)', 'O(log n)'], 1, 'Linked lists lack random access, so you must walk pointer-by-pointer from head: O(n).'),
    mcq('How do you detect a cycle in a linked list using O(1) extra space?', ['Floyd\'s tortoise and hare (slow moves 1 step, fast moves 2 steps)', 'Binary search on node values', 'Use std::sort on the pointers'], 0, 'If a cycle exists, the fast pointer laps and meets the slow pointer inside the cycle.'),
    fib('The `next` pointer of the final node in a non-circular linked list should equal _____.', ['nullptr', 'NULL'], 'Marks the end of the chain.', 'nullptr indicates there is no subsequent node.'),
    fib('When you have a pointer `p` to a `Node`, `p->value` is shorthand for `(*p)._____`.', ['value'], 'Member accessed via arrow operator.', 'The arrow operator `p->member` dereferences pointer `p` and accesses `member`.'),
    tf('Inserting a node at the head of a singly linked list takes O(1) time.', true, 'Just set `newNode->next = head` and `head = newNode`—constant work regardless of list length.'),
    tf('Compared to `std::vector`, linked lists have better CPU cache locality.', false, 'Vector elements sit contiguously in RAM (cache-friendly), whereas linked list nodes can be scattered across memory.')
  ],
  22: [
    mcq('You push `10`, `20`, `30` onto a stack, call `pop()`, push `40`, then call `top()`. What does `top()` return?', ['10', '30', '40'], 2, 'After pushing 10, 20, 30 -> pop removes 30 -> push 40 puts 40 on top -> top() returns 40.'),
    mcq('Why must you check `!st.empty()` BEFORE calling `st.top()` or `st.pop()`?', ['To reverse the stack', 'Calling top() or pop() on an empty std::stack is undefined behavior (often crashes)', 'Because top() returns bool when empty'], 1, 'std::stack does not perform bounds checking; accessing an empty stack crashes or reads invalid memory.'),
    mcq('When validating brackets on input `")( "` (starting with closing paren), what happens at index 0?', ['Push `)` onto the stack', 'Stack is empty when seeing `)`, so immediately return invalid (`NO`)', 'Skip index 0'], 1, 'A closing bracket with no matching opening bracket on the stack means the string cannot be balanced.'),
    mcq('Which algorithm explicitly or implicitly relies on a stack?', ['Breadth-first search (BFS)', 'Depth-first search (DFS) & function call stack', 'Binary search'], 1, 'Function calls and DFS both follow LIFO order—the newest call/node finishes first.'),
    fib('A stack follows the _____ ordering principle (4-letter acronym).', ['LIFO'], 'Last In, First Out.', 'The last item pushed onto a stack is the first item popped off.'),
    fib('In C++, calling `st._____()` removes the top element of a stack WITHOUT returning its value.', ['pop'], '3-letter method name.', 'std::stack::pop() returns void; read st.top() before calling st.pop().'),
    tf('In C++, `int x = st.pop();` compiles and stores the removed top value in `x`.', false, 'std::stack::pop() has return type `void`! You must call `int x = st.top(); st.pop();`.'),
    tf('All standard stack operations (`push`, `pop`, `top`, `empty`) run in O(1) time.', true, 'Only the top end of the stack is ever touched, so every operation is constant time.')
  ],
  23: [
    mcq('You push `5`, `8`, `2` into a queue, call `pop()`, push `9`, then print `front()` and `back()`. What prints?', ['8 9', '5 9', '2 9'], 0, 'Queue is [5, 8, 2]; pop removes 5 -> [8, 2]; push 9 -> [8, 2, 9]. Front is 8, back is 9.'),
    mcq('Which container always returns the LARGEST element at `.top()` by default?', ['std::queue<int>', 'std::priority_queue<int>', 'std::stack<int>'], 1, 'priority_queue is a max-heap by default, keeping the largest element on top in O(log n) per push/pop.'),
    mcq('Why does a queue fit Breadth-First Search (BFS)?', ['It gives the most recently visited node first', 'It processes older (closer-level) nodes before newly discovered (deeper-level) nodes', 'It sorts nodes alphabetically'], 1, 'FIFO guarantees distance-1 neighbors are all processed before distance-2 nodes.'),
    mcq('What does `q.front()` do to the size of queue `q`?', ['Decreases size by 1', 'Leaves size unchanged (peeks without removing)', 'Clears the queue'], 1, 'front() only reads the oldest element; call q.pop() to remove it.'),
    fib('A standard queue follows the _____ ordering principle (4-letter acronym).', ['FIFO'], 'First In, First Out.', 'The earliest element pushed to the back is the first removed from the front.'),
    fib('To turn `std::priority_queue<int>` into a MIN-heap (smallest on top), pass comparator `std::_____<int>`.', ['greater'], 'Opposite of less.', 'priority_queue<int, vector<int>, greater<int>> puts the smallest element at top().'),
    tf('In `std::queue`, elements are added at the back (`push`) and removed from the front (`pop`).', true, 'That two-ended FIFO discipline is the defining property of a queue.'),
    tf('Push and pop on a `std::priority_queue` of `n` elements take O(1) time.', false, 'Heap maintenance takes O(log n) time for push and pop; only top() is O(1).')
  ],
  24: [
    mcq('In a Binary Search Tree (BST), which traversal prints all node values in sorted ascending order?', ['Preorder (Node, Left, Right)', 'Inorder (Left, Node, Right)', 'Postorder (Left, Right, Node)'], 1, 'Because left < node < right, visiting Left then Node then Right yields sorted order.'),
    mcq('Which traversal is most natural for deleting/freeing every node in a binary tree without losing child pointers?', ['Postorder (Left, Right, Node)', 'Preorder', 'Inorder'], 0, 'Postorder frees both children BEFORE deleting the parent node itself.'),
    mcq('What is the height of a balanced binary tree containing `n` nodes?', ['O(n)', 'O(log n)', 'O(n²)'], 1, 'Each level doubles capacity, so n nodes fit in ~log₂(n) levels.'),
    mcq('What happens to BST search time if you insert `[1, 2, 3, 4, 5]` in sorted order into a plain unbalanced BST?', ['Remains O(log n)', 'Degenerates into a skewed chain with O(n) height', 'Refuses duplicates'], 1, 'Each node goes strictly to the right child, forming a linked list of height n.'),
    fib('A tree node that has ZERO children is called a _____.', ['leaf', 'leaf node'], 'Botanical metaphor.', 'Nodes with left == nullptr and right == nullptr are leaves.'),
    fib('In a binary tree with `n` nodes and no cycles, there are always exactly `n - _____` edges.', ['1'], 'Every non-root node has 1 parent edge.', 'A tree on n vertices always has n - 1 edges.'),
    tf('In a Binary Search Tree, every value in the ENTIRE left subtree of `root` must be smaller than `root->value` (not just the immediate left child).', true, 'The BST invariant applies recursively to entire left and right subtrees.'),
    tf('A binary tree can contain cycles as long as every node has at most 2 children.', false, 'By definition, a tree is connected and acyclic; adding a cycle makes it a general graph, not a tree.')
  ],
  25: [
    mcq('An undirected graph has `V = 10,000` vertices and `E = 15,000` edges. Why is an adjacency list far better than an adjacency matrix?', ['Matrix takes O(V²) = 10⁸ booleans, while list takes only O(V + E) memory', 'Matrix cannot represent undirected graphs', 'Adjacency list gives O(1) edge lookup'], 0, 'For sparse graphs (E << V²), an adjacency list saves orders of magnitude of memory and traversal time.'),
    mcq('When adding an UNDIRECTED edge between `u` and `v` in `vector<vector<int>> adj`, what must you write?', ['adj[u].push_back(v); only', 'Both adj[u].push_back(v); and adj[v].push_back(u);', 'adj[u][v] = 1;'], 1, 'Undirected edges go both ways, so v is a neighbor of u AND u is a neighbor of v.'),
    mcq('What is the sum of degrees of all vertices in an undirected graph with `E` edges?', ['E', '2E', 'E²'], 1, 'Every edge contributes 1 to each of its two endpoints, so total degree = 2E (Handshaking Lemma).'),
    mcq('In an adjacency list representation, how do you get the degree of node `u`?', ['adj[u].size()', 'adj.size()', 'Run DFS from u'], 0, 'Each entry in adj[u] is one incident edge, so adj[u].size() is u\'s degree in O(1).'),
    fib('A path in a graph that starts and ends at the same vertex (using at least one edge) is called a _____.', ['cycle'], 'Circular path.', 'A cycle returns to its starting vertex along distinct edges.'),
    fib('A maximal group of vertices in an undirected graph that can all reach one another is a connected _____.', ['component'], 'Graph piece.', 'Each isolated island of reachable nodes is a connected component.'),
    tf('A tree is simply a connected undirected graph with NO cycles.', true, 'Any connected acyclic undirected graph on n nodes is a tree (with n - 1 edges).'),
    tf('An adjacency matrix uses O(V + E) space.', false, 'An adjacency matrix always allocates a V × V table, taking O(V²) space regardless of how few edges E exist.')
  ],
  26: [
    mcq('Why do we mark `visited[v] = true` right when PUSHING `v` into the BFS queue (instead of when popping `v`)?', ['To sort the queue', 'Otherwise the same node gets pushed multiple times by different neighbors before being popped', 'Because popping resets visited'], 1, 'Marking on push guarantees each vertex enters the queue at most once, keeping BFS strictly O(V + E).'),
    mcq('For what type of graph does plain BFS guarantee the shortest path from `start`?', ['All graphs including negative edge weights', 'Unweighted graphs (or equal-weight edges)', 'Weighted DAGs only'], 1, 'BFS explores in order of edge count (0, 1, 2, ...), which equals shortest distance only when all edges have equal cost.'),
    mcq('What happens if you run DFS or BFS on a graph with cycles WITHOUT a `visited` array?', ['It automatically stops after V steps', 'It loops infinitely around cycles', 'It finds all shortest paths'], 1, 'Without tracking visited nodes, traversal keeps revisiting nodes around a cycle forever.'),
    mcq('What is the time complexity of BFS/DFS using an adjacency list on a graph with `V` vertices and `E` edges?', ['O(V * E)', 'O(V + E)', 'O(V²)'], 1, 'Each vertex is visited once and each edge is inspected at most twice: O(V + E).'),
    fib('BFS uses a _____ to visit vertices level by level, whereas DFS uses recursion or a stack.', ['queue'], 'FIFO container.', 'A queue guarantees distance-d nodes finish before distance-(d+1) nodes.'),
    fib('To find shortest paths when edges have POSITIVE unequal weights, replace plain BFS with _____\'s algorithm.', ['Dijkstra', 'dijkstra'], 'Famous shortest-path algorithm using a priority queue.', 'Dijkstra\'s algorithm uses a min-priority queue to expand closest-cost vertices first.'),
    tf('Running BFS from node 0 visits all nodes in the entire graph even if the graph is disconnected.', false, 'A single BFS/DFS only reaches vertices in node 0\'s connected component; loop over all vertices 0..n-1 to cover disconnected components.'),
    tf('When computing `dist[v]` during BFS, `dist[v] = dist[u] + 1` whenever `v` is first discovered from `u`.', true, 'The first time BFS discovers v from u gives the minimum edge count from the source.')
  ],
  27: [
    mcq('In interval scheduling (max non-overlapping intervals), how must you sort intervals before picking greedily?', ['By start time ascending', 'By length (duration) ascending', 'By end time ascending'], 2, 'Choosing the interval that finishes EARLIEST leaves the maximum remaining timeline for future intervals.'),
    mcq('Coin denominations are `{1, 3, 4}` and target is `6`. What does greedy (largest coin first) pick vs. optimal?', ['Greedy picks 4+1+1 (3 coins), while optimal is 3+3 (2 coins)', 'Greedy picks 3+3 (2 coins)', 'Both take 4 coins'], 0, 'This classic counterexample proves greedy coin-changing fails for non-canonical coin sets.'),
    mcq('What is the "exchange argument" used for?', ['Swapping variables in C++', 'Proving a greedy choice can safely replace any other choice in an optimal solution without worsening it', 'Sorting faster than O(n log n)'], 1, 'If you can transform any optimal solution step-by-step into the greedy solution without losing optimality, greedy is proven correct.'),
    mcq('Suppose you have fractional knapsack (you can take fractions of items). Which greedy rule is optimal?', ['Heaviest item first', 'Highest value-to-weight ratio (`value / weight`) first', 'Lightest item first'], 1, 'Maximizing value per unit weight at every step is optimal when fractions are allowed (though it fails for 0/1 knapsack!).'),
    fib('Greedy algorithms always make the _____ optimal choice at the current step without backtracking.', ['locally', 'local'], 'Opposite of globally.', 'Greedy chooses what looks best locally right now.'),
    fib('If a greedy approach fails on a counterexample because future choices depend on previous combinations, try _____ programming.', ['dynamic'], 'Stores overlapping subproblems.', 'Dynamic programming evaluates all relevant subproblem choices rather than committing greedily.'),
    tf('If a greedy algorithm works on 3 small test cases you made up, it is guaranteed to be optimal for all inputs.', false, 'Many wrong greedy strategies pass small tests; you should always look for counterexamples or prove the greedy choice property.'),
    tf('Interval scheduling sorted by earliest finish time runs in O(n log n) due to the initial sort.', true, 'Sorting takes O(n log n) and the single greedy pass takes O(n).')
  ],
  28: [
    mcq('What turns slow O(2ⁿ) recursive Fibonacci into O(n) dynamic programming?', ['Removing the base case', 'Caching/storing each subproblem answer so `F(k)` is computed only once', 'Using `long long` instead of `int`'], 1, 'Eliminating redundant recomputation of overlapping subproblems cuts work from exponential to linear.'),
    mcq('What are the two core properties a problem needs for Dynamic Programming to apply?', ['Sorted input & binary search', 'Overlapping subproblems & optimal substructure', 'Unique keys & hashing'], 1, 'Overlapping subproblems mean sub-answers repeat; optimal substructure means optimal solutions compose from optimal sub-solutions.'),
    mcq('What is the key difference between Top-Down (memoization) and Bottom-Up (tabulation) DP?', ['Top-Down uses recursion + cache; Bottom-Up fills a table iteratively from base cases', 'Top-Down is O(n²); Bottom-Up is O(1)', 'Bottom-Up cannot solve stair-climbing'], 0, 'Memoization recurses down and caches results; tabulation builds answers iteratively from smallest subproblems.'),
    mcq('For climbing stairs with 1 or 2 steps, given `ways[0]=1, ways[1]=1`, what is `ways[5]`?', ['5', '8', '13'], 1, 'ways = [1, 1, 2, 3, 5, 8], so ways[5] = ways[4] + ways[3] = 5 + 3 = 8.'),
    fib('In DP, the formula expressing `dp[i]` in terms of smaller states is called the _____ (or recurrence).', ['transition'], 'Moves from smaller states to larger states.', 'The state transition links a problem state to its smaller subproblems.'),
    fib('Caching results inside a recursive DP function so each state is evaluated once is called _____.', ['memoization'], 'Think "taking a memo" (note: no "r"!).', 'Memoization records computed recursive return values in a lookup array or map.'),
    tf('Greedy algorithms and Dynamic Programming solve the exact same problems in the exact same way.', false, 'Greedy commits to one local choice immediately; DP systematically considers multiple choices and combines saved subproblem results.'),
    tf('Initializing DP base cases before the loop starts is optional in bottom-up tabulation.', false, 'Without accurate base cases (like dp[0] = 1), every subsequent transition computes garbage.')
  ],
  29: [
    mcq('You have `cost = {10, 15, 20}`. Starting at step 0 or 1 with `dp[0]=0, dp[1]=0`, and `dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2])`, what is `dp[3]`?', ['15', '25', '30'], 0, 'Step 1 (cost 0) -> jump 2 steps paying cost[1]=15 reaches top (step 3) for total 15!'),
    mcq('In Coin Change (`min coins to make amount`), what should `dp[x]` be initialized to before taking `min(...)`?', ['0', '-1', 'A large sentinel value INF (e.g. amount + 1)'], 2, 'If dp[x] starts at 0, min(0, dp[x-c]+1) stays 0! Start unreachable states at INF (except dp[0] = 0).'),
    mcq('How can you optimize `dp[i] = dp[i-1] + dp[i-2]` from O(n) space down to O(1) space?', ['Use a hash map', 'Keep only two rolling variables `prev1` and `prev2` instead of a full vector', 'Pass dp by value'], 1, 'Because dp[i] only looks back 2 indices, storing just the previous 2 values drops memory to O(1).'),
    mcq('In House Robber (`cannot rob adjacent houses`), what is the recurrence for `dp[i]` (max money up to house `i`)?', ['dp[i] = dp[i-1] + nums[i]', 'dp[i] = max(dp[i-1], dp[i-2] + nums[i])', 'dp[i] = min(dp[i-1], dp[i-2])'], 1, 'Either skip house i (keep dp[i-1]) or rob house i and add dp[i-2].'),
    fib('In 1D Coin Change, we set base case `dp[0] = _____` because 0 coins are needed to make amount 0.', ['0'], 'Zero amount needs zero coins.', 'dp[0] = 0 anchors the recurrence for all positive amounts.'),
    fib('The classic O(n) 1D DP algorithm for Maximum Subarray Sum is named _____\'s algorithm.', ['Kadane', 'kadane'], 'Starts with K.', 'Kadane\'s algorithm decides at each element whether to extend the current subarray or start fresh.'),
    tf('In bottom-up 1D DP, reading `dp[i + 1]` while computing `dp[i]` left-to-right reads uncomputed state.', true, 'States must be computed in dependency order before being referenced.'),
    tf('Every 1D DP problem requires O(n) memory and can never be space-optimized.', false, 'Whenever dp[i] only depends on a fixed window of recent states (like i-1 and i-2), space drops to O(1).')
  ],
  30: [
    mcq('On a `3 × 3` grid moving only RIGHT or DOWN from `(0,0)` to `(2,2)`, how many unique paths exist?', ['4', '6', '9'], 1, 'Grid counts: row0=[1,1,1], row1=[1,2,3], row2=[1,3,6] -> 6 paths!'),
    mcq('In 0/1 Knapsack (`dp[i][w] = max value using first i items with capacity w`), when you choose to TAKE item `i`, what is the value?', ['dp[i-1][w] + val[i]', 'dp[i-1][w - weight[i]] + val[i]', 'dp[i][w - weight[i]]'], 1, 'Taking item i uses `weight[i]` capacity, so you add `val[i]` to the best value from the previous `i-1` items with remaining capacity `w - weight[i]`.'),
    mcq('When optimizing 0/1 Knapsack down to a 1D array `dp[w]`, why MUST capacity `w` loop BACKWARDS from `W` down to `weight[i]`?', ['It is faster for CPU cache', 'Looping forward would reuse the SAME item multiple times (turning 0/1 into unbounded knapsack!)', 'C++ vectors prefer reverse loops'], 1, 'Looping backwards ensures `dp[w - weight[i]]` still holds values from row `i - 1`, not already updated in row `i`.'),
    mcq('In Edit Distance between strings `s1` (len m) and `s2` (len n), what are the dimensions of the DP table?', ['m × n (or (m+1) × (n+1) to include empty prefixes)', 'm + n', '1 × m'], 0, '(m+1) × (n+1) cleanly handles empty string base cases where dp[0][j] = j and dp[i][0] = i.'),
    fib('In grid path counting (`right` or `down`), cell `(r, c)` transitions from `dp[r-1][c]` and `dp[r][_____]`.', ['c-1', 'c - 1'], 'The cell immediately to the left.', 'You can enter (r, c) only from above (r-1, c) or from the left (r, c-1).'),
    fib('When neither `r` nor `c` can exceed 1,000, a 2D table `dp[R][C]` uses _____ space.', ['O(R * C)', 'O(RC)', 'O(R*C)'], 'Product of dimensions.', 'Storing R rows of C columns requires O(R × C) space.'),
    tf('In Edit Distance, if `s1[i-1] == s2[j-1]`, no edit is needed at that step so `dp[i][j] = dp[i-1][j-1]`.', true, 'Matching characters cost 0 additional edits.'),
    tf('In 2D grid DP where `dp[r][c]` depends on `(r-1, c)` and `(r, c-1)`, filling bottom-to-top right-to-left gives the same answer.', false, 'Filling bottom-to-top reads `(r-1, c)` before it has been computed! Always respect dependency order.')
  ],
  31: [
    mcq('A problem says: "Given an UNSORTED array of 10⁵ integers, find the length of the longest contiguous subarray with sum K (numbers can be negative)." Which pattern works in O(n)?', ['Sliding window only', 'Prefix sum + hash map counting seen prefix sums', 'Binary search'], 1, 'Negative numbers break sliding window monotonicity! Prefix sum + hash map checks if `currSum - K` appeared earlier in O(n).'),
    mcq('You see `n <= 200,000` and "find the minimum capacity X such that all packages ship within D days." Which technique fits?', ['Backtracking', 'Binary search on the answer + O(n) greedy feasibility check', '2D DP'], 1, 'If capacity X works, any capacity > X works -> monotonic -> binary search X in O(n log(sum)).'),
    mcq('You see "find all unique combinations of numbers summing to target (n <= 15)." Which technique fits?', ['Backtracking', 'BFS shortest path', 'DSU'], 0, 'Listing all actual valid combinations with tiny constraint n <= 15 points directly to backtracking.'),
    mcq('Why is checking constraints (`n <= 20` vs `n <= 10⁵` vs `n <= 10⁹`) one of the first steps in solving an unseen problem?', ['Constraints dictate what time complexity can pass within 1–2 seconds', 'Constraints pick variable names', 'Constraints tell you which header to include'], 0, 'Knowing whether O(2ⁿ), O(n²), O(n log n), or O(log n) is required narrows down the candidate algorithms immediately.'),
    fib('When negative values are present in a subarray sum problem, _____ window fails because shrinking no longer guarantees a smaller sum.', ['sliding'], '2-word pattern: _____ window.', 'Sliding window relies on monotonic addition/removal, which breaks with negative numbers.'),
    fib('Before jumping straight into optimizing, first verify you understand the task by outlining the simple _____ force idea.', ['brute'], '_____ force.', 'A brute-force baseline clarifies constraints, edge cases, and what repeated work needs optimizing.'),
    tf('Real coding interviews usually label each problem with the exact data structure you should use.', false, 'Interviews omit pattern tags; recognizing clues from problem structure and constraints is a core skill.'),
    tf('Always test edge cases like empty input, single element, all-identical values, and negative numbers before finishing.', true, 'Most off-by-one and initialization bugs hide in boundary inputs.')
  ],
  32: [
    mcq('You get an interview prompt: "Find two numbers in an array that sum to target." What should you ask BEFORE writing code?', ['"Can the array contain duplicates, negative numbers, or be unsorted? Return indices or values?"', '"What compiler version is on your laptop?"', 'Nothing—start typing immediately'], 0, 'Clarifying assumptions (sorted? duplicates? return format? empty input?) avoids solving the wrong problem.'),
    mcq('After coding a clean solution in a mock interview, what should you do next before declaring you are done?', ['Dry-run your actual code line by line on a sample AND an edge case, then state Time & Space complexity', 'Erase comments', 'Say "it compiles" and stop'], 0, 'Tracing your code catches typos/off-by-ones, and proactively stating Big-O completes the evaluation.'),
    mcq('You realize mid-coding that your brute-force idea is O(n²) and the interviewer asks "Can we do better?" Best response?', ['Go completely silent for 3 minutes', 'State the bottleneck ("the inner scan repeats lookups") and ask if a hash map or sorting tradeoff works', 'Delete everything without explaining'], 1, 'Thinking aloud about where time is wasted lets the interviewer collaborate and see your engineering judgment.'),
    mcq('When stuck for a minute in an interview, which move usually unlocks progress fastest?', ['Trace a small concrete example by hand and watch what information you keep reusing', 'Keep staring at blank code', 'Switch to a harder problem'], 0, 'Working a tiny example manually exposes patterns (like sorted pointers, caches, or stacks).'),
    fib('In an interview, always state both time complexity and _____ complexity after testing your solution.', ['space', 'memory'], 'How much extra RAM your algorithm uses.', 'Interviewers evaluate both runtime (time) and auxiliary memory (space) complexity.'),
    fib('Testing your written code by manually stepping through variable values on paper/whiteboard is called a _____ run.', ['dry'], 'Opposite of "wet" run.', 'A dry run catches subtle loop-bound or initialization mistakes before hitting Run.'),
    tf('Staying silent for minutes while thinking is preferred over narrating your tradeoffs.', false, 'Interviewers cannot evaluate silent thoughts; brief narration shows structured reasoning.'),
    tf('Writing a working brute-force idea first and clearly explaining its O(n²) cost is better than jumping straight into a buggy optimization.', true, 'Establishing correctness first gives you a solid fallback and clarifies what bottleneck to optimize.')
  ],
  33: [
    mcq('You open a 4-problem beginner contest. What is the best way to spend the first 2 minutes?', ['Code Problem A without reading the end of the statement', 'Read problem statements & constraints carefully to pick the easiest guaranteed solve first', 'Start with the last problem'], 1, 'Reading constraints and edge cases prevents costly Wrong Answer penalties and ensures you grab quick solves first.'),
    mcq('Your submission gets "Time Limit Exceeded" (TLE) on `n = 100,000`. What is the most likely culprit?', ['You printed a trailing newline', 'An O(n²) algorithm (nested loops or repeated linear scans)', 'Missing semicolon'], 1, 'TLE means your code compiled and ran, but its algorithmic complexity is too slow for the maximum constraint.'),
    mcq('What does "upsolving" mean after a contest ends?', ['Reading your rating graph only', 'Solving the problems you could not finish during the contest—by reading editorials if needed and coding them yourself', 'Deleting your submissions'], 1, 'Upsolving 1–2 problems just above your current level is the fastest way to learn new patterns.'),
    mcq('Before submitting in a contest with Wrong Answer time penalties, you should check:', ['32-bit `int` overflow (use `long long` for large sums/products) and edge cases like `n = 0` or `n = 1`', 'Font size of your IDE', 'How many blank lines you left'], 0, 'Integer overflow and n=1 edge cases cause the majority of avoidable Wrong Answer penalties.'),
    fib('If multiplying two `int` values up to 10⁶ × 10⁶ = 10¹², cast or store them in _____ to avoid overflow.', ['long long', 'int64_t'], '64-bit integer type in C++.', '32-bit int caps around 2.1×10⁹; long long handles up to 9×10¹⁸.'),
    fib('The verdict _____ means your program produced incorrect output on at least one hidden test case.', ['WA', 'Wrong Answer'], 'Abbreviated WA.', 'Wrong Answer (WA) means logic or edge-case output mismatched expected output.'),
    tf('Upsolving problems you missed right after a contest accelerates growth far more than only solving easy warmups.', true, 'Struggling with a problem makes the editorial insight stick deeply once you implement it yourself.'),
    tf('If `n` is up to 10⁵ and you multiply two numbers up to 10⁵ together (`n * n`), `int` will never overflow.', false, '10⁵ × 10⁵ = 10¹⁰, which EXCEEDS 32-bit signed `int` max (~2.14 × 10⁹)! Always use `long long`.')
  ],
  34: [
    mcq('Trace Euclid\'s algorithm on `gcd(48, 18)`. What are the `(a, b)` pairs in order?', ['(48,18) -> (18,12) -> (12,6) -> (6,0) => 6', '(48,18) -> (30,18) -> (12,6) => 3', '(48,18) -> (18,9) => 9'], 0, '48%18=12, 18%12=6, 12%6=0, returning a = 6.'),
    mcq('Which bitwise expression checks whether positive integer `x` is an exact power of 2?', ['(x & 1) == 0', '(x & (x - 1)) == 0', '(x | 1) == x'], 1, 'A power of 2 has a single 1-bit; subtracting 1 flips all bits below it, so x & (x - 1) equals 0 (require x > 0).'),
    mcq('If `MOD = 1000000007`, how do you safely compute `(a - b) % MOD` in C++ when `a` could be smaller than `b`?', ['(a - b) % MOD', '((a % MOD - b % MOD) + MOD) % MOD', '(a % MOD) / (b % MOD)'], 1, 'In C++, `%` on a negative dividend stays negative! Adding `+ MOD` before `% MOD` keeps the result in `[0, MOD - 1]`.'),
    mcq('In the Sieve of Eratosthenes up to `n`, why can the outer loop stop at `i * i <= n`?', ['Every composite <= n has at least one prime factor <= sqrt(n)', 'Primes never exceed sqrt(n)', 'Inner loop overflows otherwise'], 0, 'Any composite number <= n has a factor <= √n, so all composites are already crossed out by the time i² > n.'),
    fib('The bitwise operator `^` represents _____, which evaluates to 1 only when two bits differ.', ['XOR', 'exclusive or'], 'Useful for canceling pairs (x ^ x == 0).', 'XOR outputs 1 when bits differ; x ^ x = 0 and x ^ 0 = x.'),
    fib('Computing `1 << k` shifts 1 left by `k` bits, which equals 2 raised to the power _____.', ['k'], 'Exponent of 2.', 'Each left shift multiplies by 2, so 1 << k = 2ᵏ (watch out: use 1LL << k if k >= 31!).'),
    tf('In C++, `-7 % 5` evaluates to `3`.', false, 'C++ uses truncated division, so `-7 % 5` equals `-2`, NOT `+3`! Add MOD and mod again when handling modular subtraction.'),
    tf('`x ^ x` always equals `0` for any integer `x`.', true, 'Identical bits cancel to 0 under XOR—the foundation of finding the single non-duplicate element in an array.')
  ],
  35: [
    mcq('What are the two optimizations that make Disjoint Set Union (DSU) run in nearly O(1) amortized time per operation?', ['Binary search & sorting', 'Path compression (in `find`) and union by rank/size (in `unite`)', 'Recursion & hashing'], 1, 'Path compression flattens tree depth during `find`, and union by rank/size keeps trees balanced.'),
    mcq('When merging two nodes `u` and `v` in DSU, how do you know they were ALREADY in the same connected component?', ['parent[u] == parent[v]', 'find(u) == find(v)', 'u == v only'], 1, 'Direct parents might differ before path compression; always compare root representatives `find(u) == find(v)`.'),
    mcq('When should you upgrade from a static prefix sum array to a Fenwick Tree (Binary Indexed Tree)?', ['When the array NEVER changes', 'When you need BOTH dynamic point updates and prefix/range sum queries in O(log n)', 'When you want O(1) sorting'], 1, 'Static prefix sums require O(n) per update, whereas a Fenwick Tree supports both updates and queries in O(log n).'),
    mcq('Which query can a Segment Tree handle easily that a basic Fenwick Tree cannot?', ['Prefix sum', 'Dynamic range MINIMUM or MAXIMUM query over arbitrary `[l, r]`', 'Counting elements'], 1, 'min/max do not have an inverse operation like subtraction, so range min/max needs a Segment Tree (or Sparse Table if static).'),
    fib('In DSU, setting `parent[x] = find(parent[x])` flattens lookup trees via _____ compression.', ['path'], 'Shortens paths to the root.', 'Path compression rewires visited nodes directly to the group root.'),
    fib('Both Fenwick Trees and Segment Trees answer range queries on `n` elements in _____ time.', ['O(log n)', 'log n'], 'Logarithmic in array size.', 'Tree height is O(log n), making updates and queries logarithmic.'),
    tf('In DSU, checking `parent[x] == parent[y]` without calling `find()` always tells whether `x` and `y` share a component.', false, 'A node\'s immediate `parent` may only be an ancestor, not the root. Always compare `find(x) == find(y)`.'),
    tf('Starting with `n` separate components, each successful `unite(u, v)` between two different components decreases the total component count by 1.', true, 'Merging two distinct groups combines them into one, reducing the count by 1.')
  ],
  36: [
    mcq('Which combination best demonstrates mastery in a small C++ capstone project?', ['500 lines inside main() with no tests', 'Clean functions or classes, STL containers, automated test cases, and documented Big-O tradeoffs', 'Copying someone else\'s repo without testing'], 1, 'Readable modularity, verified edge cases, and clear complexity reasoning separate strong engineers from code-copiers.'),
    mcq('Why write a test suite (even 5 small assert/test cases) for your capstone project?', ['To make the file longer', 'To verify edge cases automatically and catch regressions when refactoring', 'Because clang++ requires tests'], 1, 'Automated tests let you refactor with confidence that behavior still holds.'),
    mcq('What is the best strategy for your next 100 DSA problems after this course?', ['Jump straight to 100 Hard problems on day one', 'Mix Easy and Medium problems by pattern, review misses weekly, and upsolve problems you could not finish', 'Memorize solutions without running code'], 1, 'Progressive pattern practice + reviewing mistakes builds lasting problem-solving intuition.'),
    mcq('When choosing a data structure for a capstone feature (like an undo history vs. a task queue vs. a lookup index), what guides your pick?', ['Always pick vector for everything', 'Match required operations (LIFO -> stack, FIFO -> queue, fast key lookup -> unordered_map) and their Big-O costs', 'Use the hardest structure you know'], 1, 'Choosing the simplest data structure that satisfies your operations and complexity bounds yields clean code.'),
    fib('Evaluating how runtime and memory scale as input grows is called _____ analysis.', ['complexity', 'Big-O', 'asymptotic'], 'Big-O / time & space analysis.', 'Complexity analysis justifies why your chosen data structures scale.'),
    fib('Revisiting missed quiz topics and unsolved problems on a regular cadence prevents forgetting through spaced _____.', ['repetition', 'practice', 'review'], 'Reviewing over intervals.', 'Spaced review turns short-term exposure into durable problem-solving skill.'),
    tf('Forgetting exact STL method syntax occasionally is normal—knowing what data structure fits and checking cppreference is real engineering.', true, 'Understanding concepts and tradeoffs matters far more than memorizing every method signature.'),
    tf('Once you finish the 36 lessons, you should stop writing and compiling code from scratch.', false, 'Fluency grows through building projects and consistently solving new problems from scratch.')
  ]
};

// Unified map covering all 36 lessons (lessons 1-12 from cppQuizzes + lessons 13-36 from dsaQuizzes).
export const lessonQuizzes = { ...cppQuizzes, ...dsaQuizzes };

export const cppExamQuestions = [
  mcq('What does this snippet output?\nint x = 9, y = 4;\ncout << x / y << "." << x % y;', ['2.25', '2.1', '2.2'], 1, 'Integer division 9 / 4 is 2, and remainder 9 % 4 is 1, printing "2.1".'),
  mcq('Spot the subtle bug:\nint n = 3;\nif (n = 0) cout << "Zero";\nelse cout << "Non-zero";', ['Prints Zero because n becomes 0', 'Prints Non-zero because n = 0 assigns 0 (false!) to n', 'Does not compile'], 1, 'n = 0 assigns 0 to n and evaluates to 0 (false), so the else branch runs even though n started at 3!'),
  mcq('How many times does `for (int i = 0; i <= 4; i++)` execute?', ['3', '4', '5', 'Infinite'], 2, 'i takes values 0, 1, 2, 3, and 4—a total of 5 iterations.'),
  mcq('What happens when you pass a large `vector<int>` as `void f(const vector<int>& v)`?', ['It copies the entire vector and allows edits', 'It avoids copying AND prevents accidental modification', 'It deletes the vector after f returns', 'Compile error'], 1, 'const reference avoids O(n) copying while enforcing read-only access.'),
  mcq('Given `vector<int> v = {10, 20, 30};`, which access causes undefined behavior?', ['v[0]', 'v[2]', 'v[3]', 'v.back()'], 2, 'Valid indices for size 3 are 0, 1, and 2; v[3] is out of bounds.'),
  mcq('Which correctly reads an entire line WITH spaces after `int n; cin >> n;`?', ['cin >> line;', 'cin.ignore(); getline(cin, line);', 'getline(n, line);', 'cout << line;'], 1, 'cin.ignore() clears the leftover newline after n before getline reads the full line.'),
  fib('A C++ class definition must end with a _____ after its closing brace `}`.', [';', 'semicolon'], 'Same punctuation that ends statements.', 'Forgetting the trailing semicolon in `class Foo { ... };` is a classic C++ syntax error.'),
  fib('In a function `void reset(int& x)`, the _____ makes `x` modify the caller\'s variable directly.', ['&', 'ampersand'], 'Reference symbol.', 'Pass-by-reference (&) binds x directly to the caller\'s variable.'),
  fib('To sort a vector `a` using the standard library, include `<_____>` and call `sort(a.begin(), a.end())`.', ['algorithm'], 'Header containing sort, reverse, min, max.', '<algorithm> provides std::sort.'),
  tf('An uninitialized local `int` inside `main()` is automatically set to 0 by C++.', false, 'Built-in local variables are uninitialized (contain garbage) unless explicitly initialized.'),
  tf('Marking a class method `const` (e.g., `int size() const`) promises that the method will not modify member variables.', true, 'const member functions cannot mutate non-mutable fields of the object.'),
  tf('Two full nested loops, each iterating `n` times, normally have O(n²) time complexity.', true, 'n × n operations scale quadratically as O(n²).')
];

export function gradeQuiz(questions, answers) {
  return questions.map((question, index) => {
    const userAnswer = answers[index];
    const type = question.type || 'mcq';
    let correct = false;
    let displayAnswer = '';

    if (type === 'fib') {
      const normalize = str => String(str ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/\(\)$/, '');
      const normalized = normalize(userAnswer);
      correct = normalized.length > 0 && question.answer.some(a => normalize(a) === normalized);
      displayAnswer = question.answer[0];
    } else if (type === 'tf') {
      if (userAnswer !== undefined && userAnswer !== null && String(userAnswer).trim() !== '') {
        const parsed = typeof userAnswer === 'boolean' ? userAnswer : String(userAnswer).trim().toLowerCase() === 'true';
        const isBoolStr = typeof userAnswer === 'boolean' || ['true', 'false'].includes(String(userAnswer).trim().toLowerCase());
        correct = isBoolStr && parsed === question.answer;
      }
      displayAnswer = question.answer ? 'True' : 'False';
    } else {
      const hasValue = userAnswer !== undefined && userAnswer !== null && String(userAnswer).trim() !== '';
      correct = hasValue && Number(userAnswer) === question.answer;
      displayAnswer = question.options?.[question.answer] ?? String(question.answer);
    }

    return { correct, answer: question.answer, displayAnswer, explanation: question.explanation, type };
  });
}
