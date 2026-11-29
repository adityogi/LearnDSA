/*
 * 048 Arrays And Loop Traversals
 * -------------------------------
 * Goal: Store fixed sequences in arrays, iterate with loops, and inspect element addresses.
 *
 * Key Concepts:
 * - Array indices start at 0 (valid indices for size 5 are 0..4).
 * - In C++, an array's name decays to the memory address of its first element (&marks[0]).
 * - Notice consecutive ints sit 4 bytes apart in memory.
 */

#include <iostream>

int main() {
    int marks[5] = {23, 43, 21, 90, 86};
    std::cout << "Last element marks[4] = " << marks[4] << '\n';

    std::cout << "For loop:      ";
    for (int i = 0; i < 5; i++) std::cout << marks[i] << ' ';
    std::cout << '\n';

    std::cout << "Range-for:     ";
    for (int m : marks) std::cout << m << ' ';
    std::cout << '\n';

    std::cout << "While loop:    ";
    int j = 0;
    while (j < 5) {
        std::cout << marks[j] << ' ';
        j++;
    }
    std::cout << '\n';

    std::cout << "Contiguous addresses (marks == &marks[0]): " << marks << '\n';
    for (int i = 0; i < 5; i++) {
        std::cout << "  &marks[" << i << "] = " << &marks[i] << '\n';
    }
    return 0;
}
