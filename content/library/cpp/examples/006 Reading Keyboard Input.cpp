/*
 * 006 Reading Keyboard Input
 * ---------------------------
 * Goal: Read numbers typed by the user with std::cin and print their sum.
 *
 * Key Concepts:
 * - std::cin >> x reads whitespace-separated tokens from standard input.
 * - You can chain >> to read multiple values: std::cin >> first >> second.
 * - Checking if (std::cin >> ...) guards against invalid non-numeric input.
 *
 * Sample Input:
 * 7 15
 *
 * Expected Output:
 * Enter two integers: First: 7
 * Second: 15
 * Sum: 22
 */

#include <iostream>

int main() {
    int first = 0;
    int second = 0;

    std::cout << "Enter two integers: ";
    if (!(std::cin >> first >> second)) {
        std::cerr << "Invalid input: please enter two whole numbers.\n";
        return 1;
    }

    std::cout << "First: " << first << '\n';
    std::cout << "Second: " << second << '\n';
    std::cout << "Sum: " << (first + second) << '\n';

    return 0;
}
