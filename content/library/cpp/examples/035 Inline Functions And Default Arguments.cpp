/*
 * 035 Inline Functions And Default Arguments
 * -------------------------------------------
 * Goal: Learn default parameters, inline functions, and static local variables.
 *
 * Key Concepts:
 * - Default arguments (e.g. quantity = 1) must appear on the RIGHTMOST parameters.
 * - 'inline' suggests the compiler substitute small function bodies directly at call sites.
 * - A 'static' local variable inside a function keeps its value across calls.
 */

#include <iostream>

inline int maxOfTwo(int a, int b) {
    return (a > b) ? a : b;
}

inline int productWithCallCount(int a, int b) {
    // Initialized once; preserves its count between calls.
    static int callCount = 0;
    callCount++;
    return a * b + callCount;
}

// 'quantity' defaults to 1 if omitted by the caller.
double totalCost(double price, int quantity = 1) {
    return price * quantity;
}

int main() {
    std::cout << "max(10, 20) = " << maxOfTwo(10, 20) << '\n';
    std::cout << "Call 1 (3 * 4 + 1): " << productWithCallCount(3, 4) << '\n';
    std::cout << "Call 2 (3 * 4 + 2): " << productWithCallCount(3, 4) << '\n';

    std::cout << "1 item @ 20 = " << totalCost(20.0) << '\n';
    std::cout << "5 items @ 30 = " << totalCost(30.0, 5) << '\n';

    return 0;
}
