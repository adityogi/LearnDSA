/*
 * 030 Break And Continue Basics
 * ------------------------------
 * Goal: See how 'continue' skips one iteration and 'break' exits the loop early.
 *
 * Key Concepts:
 * - continue jumps straight to the next iteration (still running i++ in a for loop).
 * - break immediately exits the enclosing loop altogether.
 *
 * Expected Output:
 * Filtering 0..9 (skip 3 with continue, stop at 7 with break):
 * 0 1 2 4 5 6
 * Stopped at 7.
 */

#include <iostream>

int main() {
    std::cout << "Filtering 0..9 (skip 3 with continue, stop at 7 with break):\n";
    for (int i = 0; i < 10; i++) {
        if (i == 3) {
            continue; // Skip printing 3, move on to i = 4
        }
        if (i == 7) {
            std::cout << "\nStopped at 7.\n";
            break; // Exit the loop immediately
        }
        std::cout << i << ' ';
    }

    return 0;
}
