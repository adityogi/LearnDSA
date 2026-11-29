/*
 * 036 Function Overloading Addition
 * ----------------------------------
 * Goal: Define multiple functions with the same name taking different numbers of parameters.
 *
 * Key Concepts:
 * - Function overloading lets one logical name ('add') work with 2 or 3 arguments.
 * - The compiler chooses which version to call based on argument count and types.
 */

#include <iostream>

int add(int a, int b) {
    return a + b;
}

int add(int a, int b, int c) {
    return a + b + c;
}

int main() {
    std::cout << "add(3, 6) = " << add(3, 6) << '\n';
    std::cout << "add(3, 4, 5) = " << add(3, 4, 5) << '\n';
    return 0;
}
