# Start here: program, output, values, input

**Why this stage:** Read each file from top to bottom. Find `#include`, `main()`, statements, types, and `return 0;`. Try changing an output string or reading keyboard values.

**Ready to continue when:** You can explain `main()`, `std::cout`, `std::cin`, variables, `const`, and type conversion.

## What the first program means

Start with `001 Hello World.cpp`. `#include <iostream>` gives the program console input and output tools. `int main()` marks where running begins. The braces `{ ... }` hold the steps in that function. `std::cout << "Hello world!\n";` sends text to the terminal, and `return 0;` reports that the program finished successfully.

Next, `003 Primitive Data Types.cpp` introduces `int`, `double`, `char`, `bool`, and `std::string`, and `006 Reading Keyboard Input.cpp` reads input with `std::cin`.

**Try it:** Copy `001 Hello World.cpp` into `../work/hello.cpp`, change the greeting, compile, and run.

## Study in this order

1. [001 Hello World.cpp](001%20Hello%20World.cpp) — Write and run your very first C++ program.
2. [002 Output And Basic Variables.cpp](002%20Output%20And%20Basic%20Variables.cpp) — Combine text output with a variable that remembers a number.
3. [003 Primitive Data Types.cpp](003%20Primitive%20Data%20Types.cpp) — Meet C++'s core built-in types and std::string for text.
4. [004 Local Global Variables And Types.cpp](004%20Local%20Global%20Variables%20And%20Types.cpp) — Understand variable scope (local vs global) and name shadowing.
5. [005 Constants With Const.cpp](005%20Constants%20With%20Const.cpp) — Protect values that should never change using the const keyword.
6. [006 Reading Keyboard Input.cpp](006%20Reading%20Keyboard%20Input.cpp) — Read numbers typed by the user with std::cin and print their sum.
7. [007 Interactive Addition.cpp](007%20Interactive%20Addition.cpp) — Prompt the user step-by-step for two integers and compute their sum.
8. [008 Reading Full Lines With Getline.cpp](008%20Reading%20Full%20Lines%20With%20Getline.cpp) — Read text containing spaces using std::getline, including after numbers.
9. [009 Output Formatting And Precedence.cpp](009%20Output%20Formatting%20And%20Precedence.cpp) — Format aligned columns with std::setw and see operator precedence.
10. [010 Type Conversion And Casting.cpp](010%20Type%20Conversion%20And%20Casting.cpp) — Understand implicit type promotion, integer division, and static_cast.
11. [011 Scope Resolution And References Intro.cpp](011%20Scope%20Resolution%20And%20References%20Intro.cpp) — See float vs double literals, global :: access, and your first reference.
12. [012 Type Aliases With Using And Typedef.cpp](012%20Type%20Aliases%20With%20Using%20And%20Typedef.cpp) — Give long complex types short, readable names with 'using' and 'typedef'.
13. [013 Namespaces And Name Conflicts.cpp](013%20Namespaces%20And%20Name%20Conflicts.cpp) — Organize code and avoid name collisions using namespaces.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
