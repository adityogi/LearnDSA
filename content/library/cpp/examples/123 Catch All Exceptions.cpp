/*
 * 123 Catch All Exceptions
 * -------------------------
 * Goal: Use a wildcard catch(...) handler as a safety net for unexpected exceptions.
 *
 * Key Concepts:
 * - 'catch (...)' catches ANY thrown exception type (int, char, double, std::exception).
 * - Always place 'catch (...)' LAST after more specific catch blocks.
 */

#include <iostream>

void throwVarious(int choice) {
    try {
        if (choice == 0) throw choice;
        if (choice == 1) throw 'a';
        if (choice == 2) throw 123.23;
    } catch (...) {
        std::cout << "Caught an exception (choice=" << choice << ")!\n";
    }
}

int main() {
    throwVarious(0);
    throwVarious(1);
    throwVarious(2);
    return 0;
}
