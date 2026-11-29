/*
 * 055 Pointer Basics And Dereferencing
 * -------------------------------------
 * Goal: Understand addresses (&), pointer dereferencing (*), and pointers-to-pointers (**).
 *
 * Key Concepts:
 * - '&a' returns the memory address where variable 'a' lives.
 * - 'int* b = &a;' stores that address inside pointer b.
 * - '*b' dereferences b to read or modify the value living at that address.
 * - 'int** c = &b;' stores the address of pointer b itself.
 */

#include <iostream>

int main() {
    int a = 9;
    int* b = &a; // b holds the memory address of a

    std::cout << "Value of a: " << a << '\n';
    std::cout << "Address of a (&a): " << &a << '\n';
    std::cout << "Pointer b holds:   " << b << '\n';
    std::cout << "Value at *b:       " << *b << '\n';

    int** c = &b; // Pointer to pointer
    std::cout << "Address of b (&b): " << c << '\n';
    std::cout << "Value via **c:     " << **c << '\n';

    return 0;
}
