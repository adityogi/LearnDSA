/*
 * 022 Switch Statement Months
 * ----------------------------
 * Goal: Match one integer value against many fixed choices using switch.
 *
 * Key Concepts:
 * - switch works on integral/char/enum values (not strings or floats).
 * - Always end each case with 'break;' unless intentional fall-through is desired.
 * - 'default:' catches any value not matched by a case.
 *
 * Sample Input:
 * 3
 *
 * Expected Output:
 * Enter a month number (1-12): It is March.
 */

#include <iostream>

int main() {
    int month = 0;
    std::cout << "Enter a month number (1-12): ";
    if (!(std::cin >> month)) return 1;

    switch (month) {
        case 1:  std::cout << "It is January.\n"; break;
        case 2:  std::cout << "It is February.\n"; break;
        case 3:  std::cout << "It is March.\n"; break;
        case 4:  std::cout << "It is April.\n"; break;
        case 5:  std::cout << "It is May.\n"; break;
        case 6:  std::cout << "It is June.\n"; break;
        case 7:  std::cout << "It is July.\n"; break;
        case 8:  std::cout << "It is August.\n"; break;
        case 9:  std::cout << "It is September.\n"; break;
        case 10: std::cout << "It is October.\n"; break;
        case 11: std::cout << "It is November.\n"; break;
        case 12: std::cout << "It is December.\n"; break;
        default: std::cout << "Invalid month number. Enter 1 to 12.\n"; break;
    }

    return 0;
}
