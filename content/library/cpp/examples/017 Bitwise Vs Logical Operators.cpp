/*
 * 017 Bitwise Vs Logical Operators
 * ---------------------------------
 * Goal: Distinguish bitwise (&, |) from logical (&&, ||) operators.
 *
 * Key Concepts:
 * - Logical && and || combine true/false conditions and short-circuit.
 * - Bitwise & and | combine individual binary bits of integers (5 | 2 == 7).
 * - Never write & when you mean && inside an if condition.
 *
 * Expected Output:
 * Logical (code == 0 && flag == 1): true
 * Bitwise 5 & 3 (0101 & 0011): 1
 * Bitwise 5 | 2 (0101 | 0010): 7
 */

#include <iostream>

int main() {
    int code = 0;
    int flag = 1;

    std::cout << std::boolalpha;
    // Use && (logical AND) to combine boolean conditions.
    std::cout << "Logical (code == 0 && flag == 1): "
              << (code == 0 && flag == 1) << '\n';

    // Bitwise operators work bit-by-bit on integer representations:
    // 5 in binary = 0101, 3 in binary = 0011, 2 in binary = 0010.
    int a = 5;
    int b = 3;
    int c = 2;
    std::cout << "Bitwise 5 & 3 (0101 & 0011): " << (a & b) << '\n';
    std::cout << "Bitwise 5 | 2 (0101 | 0010): " << (a | c) << '\n';

    return 0;
}
