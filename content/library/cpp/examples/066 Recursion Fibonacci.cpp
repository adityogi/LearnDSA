/*
 * 066 Recursion Fibonacci
 * ------------------------
 * Goal: Trace recursive Fibonacci calls and notice why naive recursion repeats work.
 *
 * Key Concepts:
 * - fib(n) = fib(n - 1) + fib(n - 2) mirrors the mathematical recurrence directly.
 * - Warning: naive recursive Fibonacci runs in O(2^n) because it recomputes smaller
 *   calls repeatedly! Use a loop or Dynamic Programming for large n (e.g. n > 35).
 *
 * Sample Input:
 * 7
 *
 * Expected Output:
 * F(7) = 13
 */

#include <iostream>

long long fibRecursive(int n) {
    if (n <= 0) return 0; // Base case F(0)
    if (n == 1) return 1; // Base case F(1)
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}

int main() {
    int n = 0;
    std::cout << "Enter n (0-35): ";
    if (!(std::cin >> n) || n < 0 || n > 35) return 1;

    std::cout << "F(" << n << ") = " << fibRecursive(n) << '\n';
    return 0;
}
