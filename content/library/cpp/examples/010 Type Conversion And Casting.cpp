/*
 * 010 Type Conversion And Casting
 * --------------------------------
 * Goal: Understand implicit type promotion, integer division, and static_cast.
 *
 * Key Concepts:
 * - Integer / integer discards decimals (7 / 2 == 3).
 * - static_cast<double>(x) explicitly converts x so decimal division occurs.
 * - Converting double -> int truncates toward zero (8.9 becomes 8, not 9).
 * - char values correspond to numeric ASCII codes ('A' is 65).
 *
 * Expected Output:
 * Implicit int -> double: 5 -> 5
 * Mixed arithmetic (3 + 0.5): 3.5
 * Integer division (7 / 2): 3
 * Floating-point division (7 / 2): 3.5
 * Truncated 8.9 -> int: 8
 * ASCII of 'A': 65, char(66): B
 */

#include <iostream>

int main() {
    // Implicit conversion: int widens safely to double.
    int itemCount = 5;
    double exactCount = itemCount;
    std::cout << "Implicit int -> double: " << itemCount << " -> " << exactCount << '\n';

    // In mixed arithmetic, int promotes to double automatically.
    int whole = 3;
    double part = 0.5;
    std::cout << "Mixed arithmetic (3 + 0.5): " << (whole + part) << '\n';

    // Two ints perform integer division (fraction discarded).
    int numerator = 7;
    int denominator = 2;
    std::cout << "Integer division (7 / 2): " << (numerator / denominator) << '\n';

    // Cast one operand to double to keep the decimal part.
    std::cout << "Floating-point division (7 / 2): "
              << static_cast<double>(numerator) / denominator << '\n';

    // Narrowing double to int truncates the fractional part.
    double measurement = 8.9;
    int truncated = static_cast<int>(measurement);
    std::cout << "Truncated 8.9 -> int: " << truncated << '\n';

    // Characters map to numeric ASCII codes.
    char letter = 'A';
    int code = letter;
    std::cout << "ASCII of 'A': " << code
              << ", char(66): " << static_cast<char>(66) << '\n';

    return 0;
}
