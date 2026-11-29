# File input/output, exceptions, and templates

**Why this stage:** Learn safe file streams, exception handling (`try`/`catch`), and generic programming with function and class templates.

**Ready to continue when:** You can read/write files safely, catch exceptions in specificity order, and write a simple template.

## How it works

`std::ofstream` writes to files and `std::ifstream` reads from them safely with `while (std::getline(in, line))`. Exceptions (`try`, `throw`, `catch`) separate error handling from normal control flow. Templates parameterize functions and classes by type `T` so one piece of code works across `int`, `double`, or custom types.

## Study in this order

1. [117 File Streams Write And Read.cpp](117%20File%20Streams%20Write%20And%20Read.cpp) — Write text to a file using std::ofstream and read it back using std::ifstream.
2. [118 File IO Student List.cpp](118%20File%20IO%20Student%20List.cpp) — Save a list of student names to a text file and read them back line by line.
3. [119 File IO Open And Close Patterns.cpp](119%20File%20IO%20Open%20And%20Close%20Patterns.cpp) — Open files using explicit .open() / .close() calls and append mode (std::ios::app).
4. [120 Preprocessor Conditional Compilation.cpp](120%20Preprocessor%20Conditional%20Compilation.cpp) — Understand #define, #ifdef, #ifndef, #if, #undef, and built-in macros.
5. [121 Exception Handling Try Catch Basics.cpp](121%20Exception%20Handling%20Try%20Catch%20Basics.cpp) — Signal and handle runtime errors cleanly across function calls using try/throw/catch.
6. [122 Multiple Catch Blocks.cpp](122%20Multiple%20Catch%20Blocks.cpp) — Handle different exception types differently using multiple catch blocks.
7. [123 Catch All Exceptions.cpp](123%20Catch%20All%20Exceptions.cpp) — Use a wildcard catch(...) handler as a safety net for unexpected exceptions.
8. [124 Rethrowing Exceptions.cpp](124%20Rethrowing%20Exceptions.cpp) — Partially handle or log an exception, then pass it up using 'throw;'.
9. [125 Derived Class Exception Order.cpp](125%20Derived%20Class%20Exception%20Order.cpp) — Learn why derived-class catch blocks MUST come BEFORE base-class catch blocks.
10. [126 Custom Terminate Handler.cpp](126%20Custom%20Terminate%20Handler.cpp) — Understand std::set_terminate when an exception goes completely uncaught.
11. [127 Function Templates Swap.cpp](127%20Function%20Templates%20Swap.cpp) — Replace duplicate overloaded functions with ONE generic function template.
12. [128 Function Templates Multiple Types.cpp](128%20Function%20Templates%20Multiple%20Types.cpp) — Write function templates that combine multiple type parameters and normal parameters.
13. [129 Template Function Overloading And Specialization.cpp](129%20Template%20Function%20Overloading%20And%20Specialization.cpp) — See how C++ chooses an exact non-template overload over a generic template.
14. [130 Class Templates Basics.cpp](130%20Class%20Templates%20Basics.cpp) — Build a reusable generic SimpleVector<T> class that computes dot products.
15. [131 Class Templates Multiple And Default Params.cpp](131%20Class%20Templates%20Multiple%20And%20Default%20Params.cpp) — Define class templates with multiple type parameters and default type arguments.
16. [132 Class Templates Non-Type Arguments.cpp](132%20Class%20Templates%20Non-Type%20Arguments.cpp) — Pass a compile-time integer size directly in template arguments (like std::array).
17. [133 Explicit Class Template Specialization.cpp](133%20Explicit%20Class%20Template%20Specialization.cpp) — Customize how a class template behaves for one specific type (e.g. int).

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
