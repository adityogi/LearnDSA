# Standard Template Library (STL) and algorithms

**Why this stage:** Prefer `std::vector`, `std::map`, `std::find`, `std::sort`, and `<random>` over writing low-level containers from scratch.

**Ready to continue when:** You can choose between `vector`, `list`, and `map` and apply `std::sort` and `std::find`.

## How it works

The C++ Standard Library gives you battle-tested containers and algorithms: `std::vector` for dynamic arrays, `std::list` for linked sequences, `std::map` for sorted key-value lookup, `std::find` / `std::sort` for algorithms, and `std::mt19937` for modern random numbers.

## Study in this order

1. [134 Vector Basics Push And Iterate.cpp](134%20Vector%20Basics%20Push%20And%20Iterate.cpp) — Use std::vector—the go-to dynamic array in the C++ Standard Template Library (STL).
2. [135 Vector Insert And Pop Operations.cpp](135%20Vector%20Insert%20And%20Pop%20Operations.cpp) — Practice vector constructors, pop_back(), and iterator-based insert().
3. [136 List Basics And Iterators.cpp](136%20List%20Basics%20And%20Iterators.cpp) — Traverse and modify a doubly linked list (std::list) using iterators.
4. [137 List Operations Sort Merge Reverse.cpp](137%20List%20Operations%20Sort%20Merge%20Reverse.cpp) — Use std::list's built-in pop_front, remove, sort, merge, and reverse methods.
5. [138 Searching In A List With Find.cpp](138%20Searching%20In%20A%20List%20With%20Find.cpp) — Search any STL container for a target value using std::find from <algorithm>.
6. [139 Converting Between Vector And List.cpp](139%20Converting%20Between%20Vector%20And%20List.cpp) — Convert cleanly between std::list and std::vector using range constructors.
7. [140 Map Basics And Lookups.cpp](140%20Map%20Basics%20And%20Lookups.cpp) — Store sorted key-value pairs in std::map and look up keys safely with .find().
8. [141 Sorting With Functors And Algorithms.cpp](141%20Sorting%20With%20Functors%20And%20Algorithms.cpp) — Sort containers ascending and descending using std::sort and std::greater<>.
9. [142 Modern Random Number Generation.cpp](142%20Modern%20Random%20Number%20Generation.cpp) — Generate uniform random integers using C++'s <random> library (Mersenne Twister).

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
