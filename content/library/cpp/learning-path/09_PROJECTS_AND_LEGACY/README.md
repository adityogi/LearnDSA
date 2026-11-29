# Projects and a C-string comparison

**Why this stage:** The three projects are optional capstones after finishing the examples. `143` shows legacy C-style `char[]` arrays for recognition alongside `std::string`.

**Ready to continue when:** You have built or extended one small project and can explain every part of it.

## How it works

A project combines input, decisions, functions, classes, and containers into one program. `143 Legacy C-Strings Comparison.cpp` shows older fixed-size `char` arrays and `<cstring>` functions so you can recognize them in legacy code—use `std::string` in your own programs.

## Optional projects

Treat these as code-reading case studies after classes and files. The login demo stores passwords as plain text, the password generator uses `rand()`, and the quiz game has Windows-specific screen-clearing calls. Build your own clean versions in `../work/`. Read each project README before compiling.

- [pass-gen](pass-gen/README.md)
- [login-system](login-system/README.md)
- [quiz-craze](quiz-craze/README.md)

## Study in this order

1. [143 Legacy C-Strings Comparison.cpp](143%20Legacy%20C-Strings%20Comparison.cpp) — Recognize fixed-size char arrays and <cstring> functions when reading older C/C++ code.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
