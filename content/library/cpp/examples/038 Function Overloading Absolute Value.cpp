/*
 * 038 Function Overloading Absolute Value
 * ----------------------------------------
 * Goal: Implement custom overloaded absolute value functions for int, double, and long.
 *
 * Key Concepts:
 * - Naming our function myAbs avoids colliding with std::abs.
 * - Notice the suffixes: -10 is int, -11.0 is double, -9L is long.
 */

#include <iostream>

int myAbs(int i) {
    std::cout << "Using integer myAbs() -> ";
    return i < 0 ? -i : i;
}

double myAbs(double d) {
    std::cout << "Using double myAbs() -> ";
    return d < 0.0 ? -d : d;
}

long myAbs(long l) {
    std::cout << "Using long myAbs() -> ";
    return l < 0 ? -l : l;
}

int main() {
    std::cout << myAbs(-10) << '\n';
    std::cout << myAbs(-11.0) << '\n';
    std::cout << myAbs(-9L) << '\n';
    return 0;
}
