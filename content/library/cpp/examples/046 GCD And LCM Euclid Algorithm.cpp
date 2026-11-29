/*
 * 046 GCD And LCM Euclid Algorithm
 * ---------------------------------
 * Goal: Compute Greatest Common Divisor (GCD) and Least Common Multiple (LCM).
 *
 * Key Concepts:
 * - Euclid's theorem: gcd(a, b) = gcd(b, a % b) until b == 0.
 * - Relation: lcm(a, b) = (a / gcd(a, b)) * b (divide first to avoid overflow!).
 *
 * Sample Input:
 * 18 12
 *
 * Expected Output:
 * GCD(18, 12) = 6
 * LCM(18, 12) = 36
 */

#include <cstdlib>
#include <iostream>

long long computeGcd(long long a, long long b) {
    a = std::abs(a);
    b = std::abs(b);
    while (b != 0) {
        long long remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
}

int main() {
    long long m = 0, n = 0;
    std::cout << "Enter two integers: ";
    if (!(std::cin >> m >> n)) return 1;

    if (m == 0 && n == 0) {
        std::cerr << "Error: Both numbers cannot be zero.\n";
        return 1;
    }

    long long gcd = computeGcd(m, n);
    long long lcm = (std::abs(m) / gcd) * std::abs(n);

    std::cout << "GCD(" << m << ", " << n << ") = " << gcd << '\n';
    std::cout << "LCM(" << m << ", " << n << ") = " << lcm << '\n';
    return 0;
}
