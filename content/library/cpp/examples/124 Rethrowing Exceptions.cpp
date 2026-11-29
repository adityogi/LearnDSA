/*
 * 124 Rethrowing Exceptions
 * --------------------------
 * Goal: Partially handle or log an exception, then pass it up using 'throw;'.
 *
 * Key Concepts:
 * - Empty 'throw;' inside a catch block rethrows the active exception to an outer try/catch.
 */

#include <iostream>

void innerWorker() {
    try {
        throw "Connection lost";
    } catch (const char* msg) {
        std::cout << "[innerWorker] Logged error: " << msg << " -> rethrowing\n";
        throw; // Propagate to caller
    }
}

int main() {
    try {
        innerWorker();
    } catch (const char* msg) {
        std::cout << "[main] Handled rethrown error: " << msg << '\n';
    }
    return 0;
}
