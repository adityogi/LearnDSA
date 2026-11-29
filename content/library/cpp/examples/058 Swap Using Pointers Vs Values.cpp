/*
 * 058 Swap Using Pointers Vs Values
 * ----------------------------------
 * Goal: Compare pass-by-value (fails to swap caller variables) vs pass-by-pointer (succeeds).
 *
 * Key Concepts:
 * - swapByValue receives copies; caller's variables remain unchanged.
 * - swapByPointer receives addresses (&x, &y) and modifies originals via *a and *b.
 * - In modern C++, pass-by-reference (int& a, int& b) is even cleaner than raw pointers.
 */

#include <iostream>

void swapByValue(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
}

void swapByPointer(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;
    std::cout << "Initial: x=" << x << ", y=" << y << '\n';

    swapByValue(x, y);
    std::cout << "After swapByValue:   x=" << x << ", y=" << y << " (unchanged)\n";

    swapByPointer(&x, &y);
    std::cout << "After swapByPointer: x=" << x << ", y=" << y << " (swapped!)\n";
    return 0;
}
