/*
 * 005 Constants With Const
 * -------------------------
 * Goal: Protect values that should never change using the const keyword.
 *
 * Key Concepts:
 * - const makes a variable read-only after initialization.
 * - Constants must be initialized at the moment they are declared.
 * - Using named constants (like MAX_MARKS) makes code clearer than magic numbers.
 *
 * Expected Output:
 * MAX_MARKS = 100
 * PI = 3.14159
 * Circle area (r = 5): 78.5397
 */

#include <iostream>

int main() {
    // Read-only constants: trying to reassign MAX_MARKS = 200 causes a compiler error.
    const int MAX_MARKS = 100;
    const double PI = 3.14159;

    std::cout << "MAX_MARKS = " << MAX_MARKS << '\n';
    std::cout << "PI = " << PI << '\n';

    double radius = 5.0;
    double area = PI * radius * radius;
    std::cout << "Circle area (r = " << radius << "): " << area << '\n';

    return 0;
}
