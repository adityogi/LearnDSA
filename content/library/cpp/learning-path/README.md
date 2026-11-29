# Learning C++ Step by Step

Read each folder from `01` to `09`. Every `.cpp` link inside these folders points directly to the sequentially numbered C++17 examples (`001`–`143`) in [`../examples/`](../examples/).

## The 9-Stage Learning Path

| Folder | Focus | Examples | Count |
| --- | --- | --- | ---: |
| `01_FIRST_PROGRAM` | Program structure, types, `cout`/`cin`, strings, namespaces | `001` – `013` | 13 |
| `02_DECISIONS_AND_LOOPS` | Operators, `if`/`else`, `switch`, loops, `break`/`continue` | `014` – `031` | 18 |
| `03_FUNCTIONS_AND_COLLECTIONS` | Functions, math algorithms, 1D/2D arrays, structs, enums | `032` – `054` | 23 |
| `04_REFERENCES_MEMORY_RECURSION` | Pointers, references, recursion, `new`/`delete` | `055` – `067` | 13 |
| `05_CLASSES_AND_OBJECTS` | Classes, constructors/destructors, `this`, `static`, `friend`, operators | `068` – `095` | 28 |
| `06_INHERITANCE_POLYMORPHISM` | Inheritance modes, overriding, virtual & abstract classes | `096` – `116` | 21 |
| `07_FILES_AND_TEMPLATES` | File streams, exceptions, function & class templates | `117` – `133` | 17 |
| `08_STL_ALGORITHMS` | Containers (`vector`, `list`, `map`, `set`), `<algorithm>`, `<random>` | `134` – `142` | 9 |
| `09_PROJECTS_AND_LEGACY` | Legacy C-string comparison (`143`) plus mini-projects | `143` + 3 projects | 1 (+ 3 projects) |

**Total curated examples**: 143 numbered files (`001`–`143`), plus mini-projects in `09_PROJECTS_AND_LEGACY/` (`login-system`, `pass-gen`, `quiz-craze`).

## How to Study Each Stage

1. Read the **Why this stage exists** and **How it works** notes in the stage's `README.md`.
2. Open the numbered examples in order, read the top header and inline comments, and predict the output before running.
3. Compile from a stage directory or from `../examples/`:
   ```bash
   clang++ -std=c++17 -Wall -Wextra "001 Hello World.cpp" -o /tmp/program && /tmp/program
   ```
4. Check the **Ready to move on** criteria at the bottom of the stage before advancing.
