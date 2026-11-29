/*
 * 007 Interactive Addition
 * -------------------------
 * Goal: Prompt the user step-by-step for two integers and compute their sum.
 *
 * Key Concepts:
 * - Printing clear prompts before each std::cin tells the user what to type.
 * - Initializing variables (int x = 0, y = 0) prevents garbage values on error.
 *
 * Sample Input:
 * 15
 * 30
 *
 * Expected Output:
 * Enter the first value: Enter the second value: Addition of 15 and 30 is 45
 */

#include <iostream>

int main() {
    int firstValue = 0;
    int secondValue = 0;

    std::cout << "Enter the first value: ";
    if (!(std::cin >> firstValue)) {
        std::cerr << "Please enter a valid integer.\n";
        return 1;
    }

    std::cout << "Enter the second value: ";
    if (!(std::cin >> secondValue)) {
        std::cerr << "Please enter a valid integer.\n";
        return 1;
    }

    std::cout << "Addition of " << firstValue << " and " << secondValue
              << " is " << (firstValue + secondValue) << '\n';

    return 0;
}
