/*
 * 031 Break And Continue In Nested Loops
 * ---------------------------------------
 * Goal: Observe that break and continue affect ONLY the innermost loop.
 *
 * Key Concepts:
 * - In nested loops, break exits the inner loop, NOT the outer loop.
 * - continue skips to the next step of the inner loop only.
 *
 * Expected Output:
 * Demonstrates inner break and inner continue across rows and columns.
 */

#include <iostream>

int main() {
    std::cout << "1) Inner break (stops each row before column 3):\n";
    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= 5; col++) {
            if (col == 3) break; // Exits inner loop only; outer loop continues
            std::cout << '(' << row << ',' << col << ") ";
        }
        std::cout << '\n';
    }

    std::cout << "\n2) Inner continue (skips column 2 in every row):\n";
    for (int row = 1; row <= 2; row++) {
        for (int col = 1; col <= 3; col++) {
            if (col == 2) continue;
            std::cout << '(' << row << ',' << col << ") ";
        }
        std::cout << '\n';
    }

    return 0;
}
