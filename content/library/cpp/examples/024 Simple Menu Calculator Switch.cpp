/*
 * 024 Simple Menu Calculator Switch
 * ----------------------------------
 * Goal: Build an interactive four-operation calculator with switch and validation.
 *
 * Key Concepts:
 * - Read expressions directly as: number operator number (e.g., 8 + 2).
 * - Always check for division by zero before computing a / b.
 * - Return a non-zero exit code (1) when input or operation is invalid.
 *
 * Sample Input:
 * 8 + 2
 *
 * Expected Output:
 * Result: 10
 */

#include <iostream>

int main() {
    double first = 0.0;
    double second = 0.0;
    char operation = '+';

    std::cout << "Enter a calculation (for example 8 + 2): ";
    if (!(std::cin >> first >> operation >> second)) {
        std::cerr << "Please enter a number, an operator (+ - * /), and another number.\n";
        return 1;
    }

    switch (operation) {
        case '+':
            std::cout << "Result: " << (first + second) << '\n';
            break;
        case '-':
            std::cout << "Result: " << (first - second) << '\n';
            break;
        case '*':
            std::cout << "Result: " << (first * second) << '\n';
            break;
        case '/':
            if (second == 0.0) {
                std::cerr << "Error: Cannot divide by zero.\n";
                return 1;
            }
            std::cout << "Result: " << (first / second) << '\n';
            break;
        default:
            std::cerr << "Unsupported operator. Use +, -, *, or /.\n";
            return 1;
    }

    return 0;
}
