/*
 * 121 Exception Handling Try Catch Basics
 * ----------------------------------------
 * Goal: Signal and handle runtime errors cleanly across function calls using try/throw/catch.
 *
 * Key Concepts:
 * - 'throw' jumps up the call stack until a matching 'catch' block handles it.
 * - Functions called inside 'try { ... }' can throw exceptions back to the caller.
 */

#include <iostream>

void validateNonZero(int value) {
    std::cout << "Checking value = " << value << '\n';
    if (value == 0) {
        throw value; // Throws an int exception
    }
}

int main() {
    std::cout << "Start\n";
    try {
        validateNonZero(5);
        validateNonZero(0); // Throws here; lines after this inside try are skipped!
        std::cout << "This line never runs.\n";
    } catch (int errorCode) {
        std::cout << "Caught integer exception: " << errorCode << '\n';
    }
    std::cout << "Program recovered cleanly and reached End.\n";
    return 0;
}
