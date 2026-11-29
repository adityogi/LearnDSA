/*
 * 049 Default Array Initialization Pitfall
 * -----------------------------------------
 * Goal: Contrast uninitialized local arrays vs zero-initialized arrays.
 *
 * Key Concepts:
 * - Pitfall: 'int bad[5];' inside a function contains GARBAGE values, NOT zeros!
 * - Writing 'int safe[5]{};' or 'int partial[5] = {10};' zero-initializes the rest.
 * - For modern code, prefer std::vector<int> v(5, 0) which always initializes cleanly.
 */

#include <iostream>

int main() {
    // Global/static arrays default to 0, whereas local arrays do NOT unless initialized!
    int zeroed[5]{};          // Every element is guaranteed to be 0
    int partial[5] = {10, 20}; // Elements 0,1 are 10,20; elements 2,3,4 are 0

    std::cout << "Zero-initialized array: ";
    for (int x : zeroed) std::cout << x << ' ';
    std::cout << '\n';

    std::cout << "Partially initialized array: ";
    for (int x : partial) std::cout << x << ' ';
    std::cout << '\n';

    return 0;
}
