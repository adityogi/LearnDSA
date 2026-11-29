/*
 * 009 Output Formatting And Precedence
 * -------------------------------------
 * Goal: Format aligned columns with std::setw and see operator precedence.
 *
 * Key Concepts:
 * - <iomanip> provides std::setw(n) to pad the next printed value to n columns.
 * - Multiplication (*) and division (/) bind tighter than addition (+) and (-).
 * - Use parentheses whenever precedence might confuse a human reader.
 *
 * Expected Output:
 * Unaligned: 78, 2, 456
 * Aligned (width 4):
 *   78
 *    2
 *  456
 * 9 + 10 * 7 - 9 * 10 = -11
 * 9 + 10 * 7 = 79
 */

#include <iomanip>
#include <iostream>

int main() {
    int x = 78;
    int y = 2;
    int z = 456;

    std::cout << "Unaligned: " << x << ", " << y << ", " << z << '\n';
    std::cout << "Aligned (width 4):\n";
    std::cout << std::setw(4) << x << '\n';
    std::cout << std::setw(4) << y << '\n';
    std::cout << std::setw(4) << z << '\n';

    // Multiplication runs before addition and subtraction:
    // 9 + (10 * 7) - (9 * 10) = 9 + 70 - 90 = -11
    int p = 9, q = 10, r = 7;
    int expr1 = p + q * r - p * q;
    int expr2 = p + q * r;

    std::cout << "9 + 10 * 7 - 9 * 10 = " << expr1 << '\n';
    std::cout << "9 + 10 * 7 = " << expr2 << '\n';

    return 0;
}
