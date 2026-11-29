/*
 * 064 Static Local And External Variables
 * ----------------------------------------
 * Goal: Observe file-scope static variables vs local variables across function calls.
 *
 * Key Concepts:
 * - A static variable at file scope is private to this .cpp translation unit.
 * - A static variable inside a function keeps its value between calls.
 * - 'extern' declares a variable defined elsewhere without allocating new storage.
 */

#include <iostream>

// Internal linkage: visible only inside this file, initialized to 0 automatically.
static int sharedCounter = 0;

void incrementAndShow() {
    int localCounter = 0;        // Re-created as 0 on every call
    static int persistent = 0;   // Initialized once; persists across calls
    localCounter++;
    persistent++;
    sharedCounter += 10;

    std::cout << "local=" << localCounter
              << ", persistent=" << persistent
              << ", sharedCounter=" << sharedCounter << '\n';
}

int main() {
    incrementAndShow();
    incrementAndShow();
    incrementAndShow();
    return 0;
}
