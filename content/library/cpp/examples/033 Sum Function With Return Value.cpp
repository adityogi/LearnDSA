/*
 * 033 Sum Function With Return Value
 * -----------------------------------
 * Goal: Write a focused function that reads no input itself, computes a result,
 *       and returns it to main().
 *
 * Key Concepts:
 * - Keeping I/O (cin/cout) in main() and logic inside functions makes code reusable.
 * - 'return a + b;' sends the result back to the caller.
 *
 * Sample Input:
 * 12 8
 *
 * Expected Output:
 * The sum is 20
 */

#include <iostream>

int sum(int a, int b) {
    return a + b;
}

int main() {
    int a = 0, b = 0;
    std::cout << "Enter two numbers: ";
    if (!(std::cin >> a >> b)) return 1;

    std::cout << "The sum is " << sum(a, b) << '\n';
    return 0;
}
