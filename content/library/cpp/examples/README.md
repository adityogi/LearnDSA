# C++ Self-Study Examples (`001` – `143`)

Welcome! Every `.cpp` file in this folder is numbered in **learning order** from `001` to `143` so an absolute beginner can learn C++ step by step just by opening and reading the files sequentially.

## How to Study This Folder

1. **Read in numerical order (`001` -> `143`)**: Each file introduces one focused concept, states the **Goal**, **Key Concepts**, and sample **Expected Output** (or usage) at the top, and explains each step with inline comments.
2. **Predict the output first**: Trace variables on paper before compiling and running.
3. **Compile and run one file at a time**:
   ```bash
   clang++ -std=c++17 -Wall -Wextra "001 Hello World.cpp" -o /tmp/program && /tmp/program
   ```
   > **Note on interactive programs**: Some files prompt for keyboard input (`std::cin`), and file-I/O examples in `117`–`122` read or write small practice files in `/tmp` or the working directory. Check the comment header at the top of each file before running.
4. **In VS Code**: Open any `.cpp` file and use the configured build task (`.vscode/tasks.json`), which compiles with `/usr/bin/clang++ -std=c++17 -Wall -Wextra` and writes the binary to `/tmp/` so this folder stays clean.
5. **Experiment on a copy**: Once you understand an example, tweak a value or add a second test case to build intuition.

## Curriculum Overview by Number Range

| Range | Stage | Topics Covered |
| --- | --- | --- |
| `001` – `013` | `01_FIRST_PROGRAM` | Hello World, variables, primitive types, `std::cin`/`std::cout`, strings, type conversion, constants, `typedef`/`using`, namespaces |
| `014` – `031` | `02_DECISIONS_AND_LOOPS` | Operators, `if`/`else`, `switch`, loops (`while`, `do-while`, `for`), `break`/`continue`, nested patterns |
| `032` – `054` | `03_FUNCTIONS_AND_COLLECTIONS` | Functions, scope, overloading, math/algorithm practice, 1D/2D arrays, structs, unions, enums |
| `055` – `067` | `04_REFERENCES_MEMORY_RECURSION` | Pointers, pointer arithmetic, references, recursion, dynamic memory (`new` / `delete`) |
| `068` – `095` | `05_CLASSES_AND_OBJECTS` | Classes, access specifiers, constructors/destructors, copy semantics, `this`, `static`, `friend`, operator overloading |
| `096` – `116` | `06_INHERITANCE_POLYMORPHISM` | Inheritance types, constructor order, method overriding, virtual functions, abstract base classes |
| `117` – `133` | `07_FILES_AND_TEMPLATES` | File streams, exception handling, function templates, class templates, specialization |
| `134` – `142` | `08_STL_ALGORITHMS` | `std::vector`, `std::list`, `std::map`, `std::set`, `std::stack`/`std::queue`, `<algorithm>` sorting/searching, modern `<random>` |
| `143` | `09_PROJECTS_AND_LEGACY` | Comparing C-style strings (`<cstring>`) vs modern `std::string`, paired with mini-projects in `../learning-path/09_PROJECTS_AND_LEGACY/` |

Also see `object_oriented_programming_in_c_study_notes.md` in this folder and the stage-by-stage guides inside [../learning-path/README.md](../learning-path/README.md).
