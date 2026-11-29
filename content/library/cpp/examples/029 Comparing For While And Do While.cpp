/*
 * 029 Comparing For While And Do While
 * -------------------------------------
 * Goal: Print 1 to 10 using all three C++ loop forms side by side.
 *
 * Key Concepts:
 * - Every for loop can be written as a while loop and vice versa.
 * - Use for when bounds/counters are explicit, while for open conditions,
 *   and do-while when the body must execute at least once.
 *
 * Expected Output:
 * for:      1 2 3 4 5 6 7 8 9 10
 * while:    1 2 3 4 5 6 7 8 9 10
 * do-while: 1 2 3 4 5 6 7 8 9 10
 */

#include <iostream>

int main() {
    std::cout << "for:      ";
    for (int i = 1; i <= 10; i++) {
        std::cout << i << ' ';
    }
    std::cout << '\n';

    std::cout << "while:    ";
    int j = 1;
    while (j <= 10) {
        std::cout << j << ' ';
        j++;
    }
    std::cout << '\n';

    std::cout << "do-while: ";
    int k = 1;
    do {
        std::cout << k << ' ';
        k++;
    } while (k <= 10);
    std::cout << '\n';

    return 0;
}
