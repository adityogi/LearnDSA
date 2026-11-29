/*
 * 014 Arithmetic And Comparison Operators
 * ----------------------------------------
 * Goal: Practice arithmetic, remainder (%), comparison, and logical operators.
 *
 * Key Concepts:
 * - Arithmetic: +, -, *, / (quotient), % (remainder of integer division).
 * - Comparison: ==, !=, <, <=, >, >= return bool (true or false).
 * - Logical: && (AND), || (OR), ! (NOT).
 *
 * Expected Output:
 * a = 9, b = 4
 * a + b = 13, a - b = 5, a * b = 36
 * a / b = 2, a % b = 1
 * a > b: true, a == b: false
 * (a > 5 && b < 5): true
 */

#include <iostream>

int main() {
    int a = 9;
    int b = 4;

    std::cout << "a = " << a << ", b = " << b << '\n';
    std::cout << "a + b = " << (a + b)
              << ", a - b = " << (a - b)
              << ", a * b = " << (a * b) << '\n';

    // Integer division drops decimals; % gives the integer remainder.
    std::cout << "a / b = " << (a / b) << ", a % b = " << (a % b) << '\n';

    std::cout << std::boolalpha;
    std::cout << "a > b: " << (a > b) << ", a == b: " << (a == b) << '\n';
    std::cout << "(a > 5 && b < 5): " << (a > 5 && b < 5) << '\n';

    return 0;
}
