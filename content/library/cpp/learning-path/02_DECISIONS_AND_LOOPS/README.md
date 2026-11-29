# Make choices and repeat work

**Why this stage:** Learn operators before `if` and `switch`. Trace a loop on paper with three values before running it.

**Ready to continue when:** You can write an `if`/`else`, a `switch`, and `for`/`while` loops without copying.

## How it works

A condition such as `marks >= 40` evaluates to `true` or `false`. An `if` block runs only when its condition is true; `else` handles the other path. `switch` selects among exact integer or character cases.

A loop repeats a block. For `for (int i = 1; i <= 5; i++)`, trace `i = 1, 2, 3, 4, 5` by hand before running. `break` exits the innermost loop; `continue` skips to the next iteration.

**Try it:** Read a number and print whether it is even using `n % 2 == 0`, then print numbers from 1 to n.

## Study in this order

1. [014 Arithmetic And Comparison Operators.cpp](014%20Arithmetic%20And%20Comparison%20Operators.cpp) — Practice arithmetic, remainder (%), comparison, and logical operators.
2. [015 Increment And Decrement Operators.cpp](015%20Increment%20And%20Decrement%20Operators.cpp) — Understand prefix (++x) vs postfix (x++) cleanly and safely.
3. [016 Assignment And Comma Expressions.cpp](016%20Assignment%20And%20Comma%20Expressions.cpp) — See how assignment returns a value and how the comma operator works.
4. [017 Bitwise Vs Logical Operators.cpp](017%20Bitwise%20Vs%20Logical%20Operators.cpp) — Distinguish bitwise (&, |) from logical (&&, ||) operators.
5. [018 Common If Else Pitfalls.cpp](018%20Common%20If%20Else%20Pitfalls.cpp) — Avoid the two classic beginner C++ bugs in if-else statements.
6. [019 If Else Grade Classifier.cpp](019%20If%20Else%20Grade%20Classifier.cpp) — Route execution down one of several branches using if / else if / else.
7. [020 Logical Operators Exam Eligibility.cpp](020%20Logical%20Operators%20Exam%20Eligibility.cpp) — Combine boolean conditions using AND (&&), OR (||), and NOT (!).
8. [021 Ternary Conditional Operator.cpp](021%20Ternary%20Conditional%20Operator.cpp) — Choose between two simple values inline using condition ? a : b.
9. [022 Switch Statement Months.cpp](022%20Switch%20Statement%20Months.cpp) — Match one integer value against many fixed choices using switch.
10. [023 Age Check With If Else And Switch.cpp](023%20Age%20Check%20With%20If%20Else%20And%20Switch.cpp) — Compare range checking (if/else) with exact-value matching (switch).
11. [024 Simple Menu Calculator Switch.cpp](024%20Simple%20Menu%20Calculator%20Switch.cpp) — Build an interactive four-operation calculator with switch and validation.
12. [025 Temperature Converter.cpp](025%20Temperature%20Converter.cpp) — Convert between Fahrenheit and Celsius with clean floating-point math.
13. [026 For Loop Counting And Step.cpp](026%20For%20Loop%20Counting%20And%20Step.cpp) — Control how a for-loop counter increments by steps other than 1.
14. [027 For Loops And Nested Grids.cpp](027%20For%20Loops%20And%20Nested%20Grids.cpp) — Master counting up, counting down, summing, and nested 2D for loops.
15. [028 While And Do While Loops.cpp](028%20While%20And%20Do%20While%20Loops.cpp) — Learn while and do-while loops, sentinels, and condition-driven repetition.
16. [029 Comparing For While And Do While.cpp](029%20Comparing%20For%20While%20And%20Do%20While.cpp) — Print 1 to 10 using all three C++ loop forms side by side.
17. [030 Break And Continue Basics.cpp](030%20Break%20And%20Continue%20Basics.cpp) — See how 'continue' skips one iteration and 'break' exits the loop early.
18. [031 Break And Continue In Nested Loops.cpp](031%20Break%20And%20Continue%20In%20Nested%20Loops.cpp) — Observe that break and continue affect ONLY the innermost loop.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
