/*
 * 034 Return Keyword And Early Exit
 * ----------------------------------
 * Goal: See how return values flow back and how early returns simplify branches.
 *
 * Key Concepts:
 * - Executing 'return' immediately exits the current function.
 * - In a void function, 'return;' exits early without returning a value.
 * - Multiple early returns eliminate deeply nested if-else blocks.
 */

#include <iostream>

int square(int number) {
    return number * number;
}

char getGrade(int score) {
    if (score < 0 || score > 100) return '?'; // Guard clause for invalid input
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
}

void printIfPositive(int number) {
    if (number <= 0) {
        std::cout << number << " is not positive; skipping.\n";
        return; // Early exit from void function
    }
    std::cout << number << " is positive.\n";
}

int main() {
    std::cout << "square(5) = " << square(5) << '\n';
    std::cout << "Grade for 92: " << getGrade(92) << ", for 45: " << getGrade(45) << '\n';
    printIfPositive(-3);
    printIfPositive(8);
    return 0;
}
