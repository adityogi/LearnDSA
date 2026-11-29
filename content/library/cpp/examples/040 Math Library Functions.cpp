/*
 * 040 Math Library Functions
 * ---------------------------
 * Goal: Use standard C++ math utilities from <cmath> and <algorithm>.
 *
 * Key Concepts:
 * - <algorithm> gives std::max and std::min.
 * - <cmath> gives std::abs, std::pow, std::sqrt, std::ceil, std::floor, std::round, std::log.
 * - Guard domain errors before calling sqrt (x >= 0) and log (x > 0).
 *
 * Sample Input:
 * 9.5 4.0
 */

#include <algorithm>
#include <cmath>
#include <iostream>

int main() {
    double x = 0.0, y = 0.0;
    std::cout << "Enter two numbers: ";
    if (!(std::cin >> x >> y)) {
        std::cerr << "Invalid input.\n";
        return 1;
    }

    std::cout << "max(x, y) = " << std::max(x, y) << '\n';
    std::cout << "min(x, y) = " << std::min(x, y) << '\n';
    std::cout << "abs(x) = " << std::abs(x) << '\n';
    std::cout << "pow(x, 2) = " << std::pow(x, 2) << '\n';

    if (x >= 0.0) std::cout << "sqrt(x) = " << std::sqrt(x) << '\n';
    else std::cout << "sqrt(x) is not real for negative x.\n";

    std::cout << "ceil(x) = " << std::ceil(x) << '\n';
    std::cout << "floor(x) = " << std::floor(x) << '\n';
    std::cout << "round(x) = " << std::round(x) << '\n';
    std::cout << "sin(x) = " << std::sin(x) << '\n';

    if (x > 0.0) std::cout << "log(x) = " << std::log(x) << '\n';
    else std::cout << "log(x) is defined only for positive x.\n";

    return 0;
}
