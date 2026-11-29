# Pointers, recursion, and dynamic memory

**Why this stage:** Draw boxes for values and arrows for pointers before studying pointer syntax. Trace factorial with n = 3 and always pair `new` with `delete`.

**Ready to continue when:** You can distinguish a value, a reference, and a pointer, and identify the base case in a recursion.

## How it works

Passing an `int` by value gives a function a copy. A reference (`int& x`) aliases the caller's variable directly, while a pointer (`int* p = &x`) holds a memory address read via `*p`.

Recursion solves smaller versions of the same task down to a stopping **base case** (`n <= 1`). Finally, `new` and `delete` manage heap memory manually (prefer `std::vector` in everyday C++).

## Study in this order

1. [055 Pointer Basics And Dereferencing.cpp](055%20Pointer%20Basics%20And%20Dereferencing.cpp) — Understand addresses (&), pointer dereferencing (*), and pointers-to-pointers (**).
2. [056 Const Pointers And Const Data.cpp](056%20Const%20Pointers%20And%20Const%20Data.cpp) — Distinguish pointer-to-const from const-pointer using the right-to-left rule.
3. [057 Pointer Arithmetic With Arrays.cpp](057%20Pointer%20Arithmetic%20With%20Arrays.cpp) — Walk through array elements by incrementing a pointer (p++).
4. [058 Swap Using Pointers Vs Values.cpp](058%20Swap%20Using%20Pointers%20Vs%20Values.cpp) — Compare pass-by-value (fails to swap caller variables) vs pass-by-pointer (succeeds).
5. [059 Struct Pointers And Arrow Operator.cpp](059%20Struct%20Pointers%20And%20Arrow%20Operator.cpp) — Access struct fields through a pointer using (*ptr).field and ptr->field.
6. [060 Function Pointers Callback.cpp](060%20Function%20Pointers%20Callback.cpp) — Pass a function as an argument (callback) using a function pointer.
7. [061 C-Style Character Arrays Basics.cpp](061%20C-Style%20Character%20Arrays%20Basics.cpp) — Understand null-terminated char arrays ('\0') used in C and legacy C++.
8. [062 String Copy With Pointers.cpp](062%20String%20Copy%20With%20Pointers.cpp) — Copy characters via pointers and understand why the trailing '\0' matters.
9. [063 String Compare With Pointers.cpp](063%20String%20Compare%20With%20Pointers.cpp) — Compare two C-strings character by character using pointers.
10. [064 Static Local And External Variables.cpp](064%20Static%20Local%20And%20External%20Variables.cpp) — Observe file-scope static variables vs local variables across function calls.
11. [065 Recursion Factorial.cpp](065%20Recursion%20Factorial.cpp) — Compute n! using a recursive function with an explicit base case.
12. [066 Recursion Fibonacci.cpp](066%20Recursion%20Fibonacci.cpp) — Trace recursive Fibonacci calls and notice why naive recursion repeats work.
13. [067 Dynamic Memory New And Delete.cpp](067%20Dynamic%20Memory%20New%20And%20Delete.cpp) — Allocate single objects and arrays on the heap safely and free them properly.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
