/*
 * 126 Custom Terminate Handler
 * -----------------------------
 * Goal: Understand std::set_terminate when an exception goes completely uncaught.
 *
 * Key Concepts:
 * - If no catch block matches a thrown exception, C++ calls std::terminate().
 * - std::set_terminate(fn) registers a custom last-resort logger before aborting.
 * - Here we catch normally at the top level while showing how set_terminate is wired.
 */

#include <cstdlib>
#include <exception>
#include <iostream>

[[noreturn]] void customTerminateHandler() {
    std::cerr << "Unhandled exception! Running custom terminate handler.\n";
    std::abort();
}

int main() {
    std::set_terminate(customTerminateHandler);

    try {
        std::cout << "Inside protected try block.\n";
        throw 100;
    } catch (int code) {
        std::cout << "Caught int exception (" << code << "), so terminate was not needed.\n";
    }
    return 0;
}
