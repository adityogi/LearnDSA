/*
 * 018 Common If Else Pitfalls
 * ----------------------------
 * Goal: Avoid the two classic beginner C++ bugs in if-else statements.
 *
 * Key Concepts:
 * - Pitfall 1: Writing 'if (a > b);' places an empty body before the semicolon,
 *   which breaks any following 'else' and makes the next line always run!
 * - Pitfall 2: Writing 'if (x = 5)' ASSIGNS 5 to x instead of comparing with '=='.
 *   Always use '==' to test equality.
 *
 * Expected Output:
 * Correct equality check: i is not 5
 * Correct comparison: 8 is greater than 3
 */

#include <iostream>

int main() {
    int i = 4;
    int z = 12;

    // Pitfall fix: use '==' for comparison, never '='.
    if (i == 5 && z > 5) {
        std::cout << "i is 5 and z > 5\n";
    } else {
        std::cout << "Correct equality check: i is not 5\n";
    }

    int a = 8, b = 3;
    // Pitfall fix: never put a semicolon right after if (condition).
    if (a > b) {
        std::cout << "Correct comparison: " << a << " is greater than " << b << '\n';
    } else {
        std::cout << a << " is not greater than " << b << '\n';
    }

    return 0;
}
