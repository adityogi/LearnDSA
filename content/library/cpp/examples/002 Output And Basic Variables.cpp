/*
 * 002 Output And Basic Variables
 * -------------------------------
 * Goal: Combine text output with a variable that remembers a number.
 *
 * Key Concepts:
 * - A variable gives a memory box a name and a type (int holds whole numbers).
 * - Single-line comments start with // and are ignored by the compiler.
 * - You can chain multiple << operators on one std::cout statement.
 *
 * Expected Output:
 * Everything is fine!
 * The stored sum is: 6
 */

#include <iostream>

int main() {
    // Print a status line ending with a newline character.
    std::cout << "Everything is fine!\n";

    // Declare an integer variable named 'sum' and initialize it to 6.
    int sum = 6;

    // Chain text and variable values together with <<.
    std::cout << "The stored sum is: " << sum << '\n';

    return 0;
}
