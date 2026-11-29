/*
 * 023 Age Check With If Else And Switch
 * --------------------------------------
 * Goal: Compare range checking (if/else) with exact-value matching (switch).
 *
 * Key Concepts:
 * - Use if/else for inequality ranges like age >= 18.
 * - Use switch for exact constant milestones like 2 or 18.
 *
 * Sample Input:
 * 18
 *
 * Expected Output:
 * You are an adult.
 * Milestone: You are 18!
 */

#include <iostream>

int main() {
    int age = 0;
    std::cout << "Tell me your age: ";
    if (!(std::cin >> age)) return 1;

    // Range check: switch cannot write 'case >= 18', so we use if/else.
    if (age >= 18) {
        std::cout << "You are an adult.\n";
    } else {
        std::cout << "You are not an adult yet.\n";
    }

    // Exact value check using switch.
    switch (age) {
        case 18:
            std::cout << "Milestone: You are 18!\n";
            break;
        case 2:
            std::cout << "Milestone: You are 2!\n";
            break;
        default:
            std::cout << "No special milestone for this age.\n";
            break;
    }

    return 0;
}
