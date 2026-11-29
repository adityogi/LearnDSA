/*
 * 019 If Else Grade Classifier
 * -----------------------------
 * Goal: Route execution down one of several branches using if / else if / else.
 *
 * Key Concepts:
 * - Only the FIRST matching branch in an if / else-if / else chain executes.
 * - Validate out-of-range inputs first before testing normal grade tiers.
 *
 * Sample Input:
 * 85
 *
 * Expected Output:
 * Enter your test score (0-100): Grade: B
 */

#include <iostream>

int main() {
    int score = 0;
    std::cout << "Enter your test score (0-100): ";
    if (!(std::cin >> score)) {
        std::cerr << "Invalid input.\n";
        return 1;
    }

    if (score < 0 || score > 100) {
        std::cout << "That score is outside the valid range.\n";
    } else if (score >= 90) {
        std::cout << "Grade: A\n";
    } else if (score >= 80) {
        std::cout << "Grade: B\n";
    } else if (score >= 70) {
        std::cout << "Grade: C\n";
    } else if (score >= 60) {
        std::cout << "Grade: D\n";
    } else {
        std::cout << "Grade: F\n";
    }

    return 0;
}
