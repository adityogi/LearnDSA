/*
 * 021 Ternary Conditional Operator
 * ---------------------------------
 * Goal: Choose between two simple values inline using condition ? a : b.
 *
 * Key Concepts:
 * - Syntax: condition ? value_if_true : value_if_false
 * - Both result expressions should have compatible types.
 * - Best for short value selections; prefer if/else for multi-step branches.
 *
 * Sample Input:
 * 65
 *
 * Expected Output:
 * Enter your marks: Result: Pass
 */

#include <iostream>
#include <string>

int main() {
    int marks = 0;
    std::cout << "Enter your marks: ";
    if (!(std::cin >> marks)) return 1;

    // Select "Pass" if marks >= 40, otherwise "Fail".
    std::string result = (marks >= 40) ? "Pass" : "Fail";

    std::cout << "Result: " << result << '\n';
    return 0;
}
