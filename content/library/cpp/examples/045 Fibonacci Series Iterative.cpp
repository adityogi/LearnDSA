/*
 * 045 Fibonacci Series Iterative
 * -------------------------------
 * Goal: Print the first n terms of the Fibonacci sequence in O(n) time.
 *
 * Key Concepts:
 * - Sequence starts 0, 1, and each next term equals the sum of the previous two.
 * - Tracking just two variables (a, b) avoids recursion overhead and saves memory.
 *
 * Sample Input:
 * 7
 *
 * Expected Output:
 * 0 1 1 2 3 5 8
 */

#include <iostream>

int main() {
    int n = 0;
    std::cout << "Enter number of terms: ";
    if (!(std::cin >> n) || n <= 0) {
        std::cout << "Please enter a positive integer.\n";
        return 0;
    }

    long long first = 0, second = 1;
    std::cout << "Fibonacci series: ";
    for (int i = 1; i <= n; i++) {
        std::cout << first << (i < n ? ' ' : '\n');
        long long next = first + second;
        first = second;
        second = next;
    }
    return 0;
}
