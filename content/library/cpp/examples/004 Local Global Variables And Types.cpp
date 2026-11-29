/*
 * 004 Local Global Variables And Types
 * -------------------------------------
 * Goal: Understand variable scope (local vs global) and name shadowing.
 *
 * Key Concepts:
 * - A global variable is declared outside all functions and visible everywhere.
 * - A local variable lives only inside its enclosing { ... } block.
 * - If a local variable has the same name as a global one, the local name wins
 *   inside that function (this is called variable shadowing).
 *
 * Expected Output:
 * Local numbers: 2 and 5
 * Character: d, Flag: 1
 * Local count: 10 (Global count is still: 100)
 */

#include <iostream>

// Global variable: accessible across the entire file.
int globalCount = 100;

int main() {
    // Local variables exist only inside main().
    int firstNumber = 2;
    int secondNumber = 5;
    char letter = 'd';
    bool isReady = true;

    std::cout << "Local numbers: " << firstNumber << " and " << secondNumber << '\n';
    std::cout << "Character: " << letter << ", Flag: " << isReady << '\n';

    // This local variable shadows the global 'globalCount' inside main().
    int globalCount = 10;

    // ::globalCount uses the scope resolution operator to reach the global one.
    std::cout << "Local count: " << globalCount
              << " (Global count is still: " << ::globalCount << ")\n";

    return 0;
}
