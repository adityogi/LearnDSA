/*
 * 057 Pointer Arithmetic With Arrays
 * -----------------------------------
 * Goal: Walk through array elements by incrementing a pointer (p++).
 *
 * Key Concepts:
 * - Adding 1 to an int* advances by sizeof(int) bytes—pointing to the next element.
 * - Notice why the original array name cannot be incremented (C++), while a pointer copy can.
 */

#include <iostream>

int main() {
    int values[] = {2, 3, 4, 5, 6};
    int* p = values; // Points to values[0]

    std::cout << "Array name always points to first element: " << *values << '\n';

    std::cout << "Stepping through with p++: ";
    for (int i = 0; i < 5; i++) {
        std::cout << *p << ' ';
        p++; // Advances to the next int slot in memory
    }
    std::cout << '\n';
    return 0;
}
