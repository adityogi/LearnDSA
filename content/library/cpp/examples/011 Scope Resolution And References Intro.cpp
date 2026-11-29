/*
 * 011 Scope Resolution And References Intro
 * ------------------------------------------
 * Goal: See float vs double literals, global :: access, and your first reference.
 *
 * Key Concepts:
 * - ::name accesses a global variable even if a local variable shares its name.
 * - Suffix 'f' creates a float literal (66.2f); without it, 66.2 is a double.
 * - A reference (int& alias = x) is another name for the exact same variable.
 *
 * Expected Output:
 * Local sum: 12, Global c: 36
 * Float: 66.2, Double: 66.2
 * Original x: 7, Alias y: 7 -> after y = 20, x is 20
 */

#include <iostream>

int c = 36; // Global variable

int main() {
    int a = 5, b = 7;
    int c = a + b; // Local 'c' shadows global 'c'

    std::cout << "Local sum: " << c << ", Global c: " << ::c << '\n';

    float f = 66.2f; // 32-bit float literal
    double d = 66.2; // 64-bit double literal (default for decimals)
    std::cout << "Float: " << f << ", Double: " << d << '\n';

    // A reference creates an alias pointing to an existing variable.
    int x = 7;
    int& y = x;
    std::cout << "Original x: " << x << ", Alias y: " << y;

    y = 20; // Changing the reference modifies x directly.
    std::cout << " -> after y = 20, x is " << x << '\n';

    return 0;
}
