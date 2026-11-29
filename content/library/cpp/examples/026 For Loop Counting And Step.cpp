/*
 * 026 For Loop Counting And Step
 * -------------------------------
 * Goal: Control how a for-loop counter increments by steps other than 1.
 *
 * Key Concepts:
 * - A for-loop update can step by 2 (i += 2), count down (i--), or multiply.
 * - Trace values by hand: i = 1, 3, 5, 7, 9 (5 iterations), then i=11 stops.
 *
 * Expected Output:
 * i = 1: C++ practice
 * i = 3: C++ practice
 * i = 5: C++ practice
 * i = 7: C++ practice
 * i = 9: C++ practice
 */

#include <iostream>

int main() {
    // Start at 1, continue while i <= 10, advance by +2 each pass.
    for (int i = 1; i <= 10; i += 2) {
        std::cout << "i = " << i << ": C++ practice\n";
    }

    return 0;
}
