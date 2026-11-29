/*
 * 065 Recursion Factorial
 * ------------------------
 * Goal: Compute n! using a recursive function with an explicit base case.
 *
 * Key Concepts:
 * - Every recursion needs: (1) a base case that stops, (2) a smaller recursive step.
 * - factorial(n) = n * factorial(n - 1), with base case factorial(0) = factorial(1) = 1.
 * - Use long long so results up to 20! fit without 32-bit int overflow.
 *
 * Sample Input:
 * 5
 *
 * Expected Output:
 * Factorial of 5 is 120
 */

#include <iostream>

long long factorial(int n) {
    if (n <= 1) return 1; // Base case stops recursion
    return static_cast<long long>(n) * factorial(n - 1);
}

int main() {
    int n = 0;
    std::cout << "Enter a non-negative integer (0-20): ";
    if (!(std::cin >> n) || n < 0 || n > 20) return 1;

    std::cout << "Factorial of " << n << " is " << factorial(n) << '\n';
    return 0;
}
