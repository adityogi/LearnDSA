# Functions, algorithms, arrays, and structs

**Why this stage:** Package reusable tasks into functions, practice string and math utilities, and master arrays, sorting, searching, and structs.

**Ready to continue when:** You can write a function, loop over an array or vector, explain index 0, and trace Bubble Sort or Binary Search.

## How it works

A function gives a repeated task a name. `int sum(int a, int b)` receives two integers and returns an integer with `return a + b;`. Overloading lets one function name support different parameter types.

Arrays and `std::vector` store sequences indexed from `0`. This stage also walks through beginner algorithms—primality, GCD/LCM, Bubble Sort, Selection Sort, Binary Search, and 2D matrix multiplication—plus `struct`, `union`, and `enum class`.

**Try it:** Write `int square(int x)` and call it twice, then implement binary search on a sorted list.

## Study in this order

1. [032 Function Basics And Prototypes.cpp](032%20Function%20Basics%20And%20Prototypes.cpp) — Break a program into named, reusable functions using prototypes, parameters,.
2. [033 Sum Function With Return Value.cpp](033%20Sum%20Function%20With%20Return%20Value.cpp) — Write a focused function that reads no input itself, computes a result,.
3. [034 Return Keyword And Early Exit.cpp](034%20Return%20Keyword%20And%20Early%20Exit.cpp) — See how return values flow back and how early returns simplify branches.
4. [035 Inline Functions And Default Arguments.cpp](035%20Inline%20Functions%20And%20Default%20Arguments.cpp) — Learn default parameters, inline functions, and static local variables.
5. [036 Function Overloading Addition.cpp](036%20Function%20Overloading%20Addition.cpp) — Define multiple functions with the same name taking different numbers of parameters.
6. [037 Function Overloading Shapes.cpp](037%20Function%20Overloading%20Shapes.cpp) — Overload functions both by parameter TYPE and by parameter COUNT.
7. [038 Function Overloading Absolute Value.cpp](038%20Function%20Overloading%20Absolute%20Value.cpp) — Implement custom overloaded absolute value functions for int, double, and long.
8. [039 Function Overloading Swap.cpp](039%20Function%20Overloading%20Swap.cpp) — Overload a reference-based swap function for multiple data types.
9. [040 Math Library Functions.cpp](040%20Math%20Library%20Functions.cpp) — Use standard C++ math utilities from <cmath> and <algorithm>.
10. [041 Hypotenuse Calculator.cpp](041%20Hypotenuse%20Calculator.cpp) — Apply std::sqrt from <cmath> to compute the hypotenuse of a right triangle.
11. [042 String Methods Guide.cpp](042%20String%20Methods%20Guide.cpp) — Tour essential std::string operations in <string>.
12. [043 Check Prime Number.cpp](043%20Check%20Prime%20Number.cpp) — Determine whether an integer is prime in O(sqrt(n)) time.
13. [044 Reverse Number And Palindrome.cpp](044%20Reverse%20Number%20And%20Palindrome.cpp) — Extract digits with % 10 and / 10 to reverse an integer and test palindrome.
14. [045 Fibonacci Series Iterative.cpp](045%20Fibonacci%20Series%20Iterative.cpp) — Print the first n terms of the Fibonacci sequence in O(n) time.
15. [046 GCD And LCM Euclid Algorithm.cpp](046%20GCD%20And%20LCM%20Euclid%20Algorithm.cpp) — Compute Greatest Common Divisor (GCD) and Least Common Multiple (LCM).
16. [047 Mean Variance And Standard Deviation.cpp](047%20Mean%20Variance%20And%20Standard%20Deviation.cpp) — Compute statistical measures over a std::vector using helper functions.
17. [048 Arrays And Loop Traversals.cpp](048%20Arrays%20And%20Loop%20Traversals.cpp) — Store fixed sequences in arrays, iterate with loops, and inspect element addresses.
18. [049 Default Array Initialization Pitfall.cpp](049%20Default%20Array%20Initialization%20Pitfall.cpp) — Contrast uninitialized local arrays vs zero-initialized arrays.
19. [050 Bubble Sort Array.cpp](050%20Bubble%20Sort%20Array.cpp) — Sort numbers ascending by repeatedly swapping adjacent out-of-order pairs.
20. [051 Selection Sort Array.cpp](051%20Selection%20Sort%20Array.cpp) — Sort elements descending (or ascending) by selecting the extreme element each pass.
21. [052 Binary Search Sorted Array.cpp](052%20Binary%20Search%20Sorted%20Array.cpp) — Sort a vector and locate a target element in O(log n) steps.
22. [053 Matrix Multiplication 2D Arrays.cpp](053%20Matrix%20Multiplication%202D%20Arrays.cpp) — Multiply an (m x n) matrix by a (p x q) matrix using 2D std::vectors.
23. [054 Structs Unions And Enums.cpp](054%20Structs%20Unions%20And%20Enums.cpp) — Bundle related fields in a struct, share storage in a union, and name states with enum.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
