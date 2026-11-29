/*
 * 128 Function Templates Multiple Types
 * --------------------------------------
 * Goal: Write function templates that combine multiple type parameters and normal parameters.
 *
 * Key Concepts:
 * - 'template <typename T1, typename T2>' lets the two inputs have completely different types.
 * - Templates can mix generic types (T data) with fixed parameter types (int indent).
 */

#include <iostream>

template <typename T1, typename T2>
double average(T1 a, T2 b) {
    return (static_cast<double>(a) + static_cast<double>(b)) / 2.0;
}

template <typename T>
void printIndented(const T& data, int spaces) {
    for (int i = 0; i < spaces; i++) std::cout << ' ';
    std::cout << data << '\n';
}

int main() {
    std::cout << "average(5, 10) = " << average(5, 10) << '\n';
    std::cout << "average(5, 10.5) = " << average(5, 10.5) << '\n';

    printIndented("Level 0", 0);
    printIndented(100, 4);
    printIndented('X', 8);
    return 0;
}
