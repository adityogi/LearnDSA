/*
 * 015 Increment And Decrement Operators
 * --------------------------------------
 * Goal: Understand prefix (++x) vs postfix (x++) cleanly and safely.
 *
 * Key Concepts:
 * - Prefix (++x): adds 1 FIRST, then returns the updated value.
 * - Postfix (x++): returns the OLD value first, then adds 1 afterward.
 * - Pitfall: Never modify the same variable twice inside one expression
 *   (like a++ + ++a); that is undefined behavior in C++. Use separate steps!
 *
 * Expected Output:
 * Start: a = 10, b = 12
 * Postfix e = (a++) + b -> e = 22, a = 11
 * Prefix d = --b -> d = 11, b = 11
 * Prefix ++a = 12, then Postfix b-- prints 11 (now b = 10)
 */

#include <iostream>

int main() {
    int a = 10;
    int b = 12;
    std::cout << "Start: a = " << a << ", b = " << b << '\n';

    // Postfix a++ uses a's current value (10) in the addition, then increments a to 11.
    int e = (a++) + b;
    std::cout << "Postfix e = (a++) + b -> e = " << e << ", a = " << a << '\n';

    // Prefix --b subtracts 1 first (b becomes 11), then assigns 11 to d.
    int d = --b;
    std::cout << "Prefix d = --b -> d = " << d << ", b = " << b << '\n';

    // Keep increments on separate statements for clarity and well-defined behavior.
    std::cout << "Prefix ++a = " << ++a;
    std::cout << ", then Postfix b-- prints " << b--;
    std::cout << " (now b = " << b << ")\n";

    return 0;
}
