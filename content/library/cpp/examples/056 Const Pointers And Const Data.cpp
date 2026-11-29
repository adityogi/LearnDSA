/*
 * 056 Const Pointers And Const Data
 * ----------------------------------
 * Goal: Distinguish pointer-to-const from const-pointer using the right-to-left rule.
 *
 * Key Concepts:
 * - const char* p: pointer to constant data (can point elsewhere; cannot edit *p).
 * - char* const p: constant pointer (cannot point elsewhere; CAN edit *p).
 * - const char* const p: neither the pointer nor the pointed data can change.
 */

#include <iostream>

int main() {
    const char fixedLetter = 'F'; // ASCII 70
    char letter = 'A';
    char other = 'Z';

    // 1. Pointer to const data: can reassign ptr, cannot modify *ptr.
    const char* ptrToConst = &fixedLetter;
    std::cout << "ptrToConst -> " << *ptrToConst << '\n';
    ptrToConst = &other; // Allowed!

    // 2. Const pointer: cannot reassign ptr, CAN modify *ptr.
    char* const constPtr = &letter;
    *constPtr = 'B'; // Allowed: changes 'letter' from 'A' to 'B'
    std::cout << "letter after editing through constPtr: " << letter << '\n';
    // constPtr = &other; // Error: constPtr itself is read-only

    return 0;
}
