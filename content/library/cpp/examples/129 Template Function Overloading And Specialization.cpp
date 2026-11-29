/*
 * 129 Template Function Overloading And Specialization
 * -----------------------------------------------------
 * Goal: See how C++ chooses an exact non-template overload over a generic template.
 *
 * Key Concepts:
 * - When both an exact function 'void inspect(int)' and 'template <typename T> void inspect(T)'
 *   match an int argument, C++ prefers the exact non-template overload!
 */

#include <iostream>

template <typename T>
void inspect(const T& value) {
    std::cout << "[Generic template] value = " << value << '\n';
}

// Exact match for int takes priority over the generic template
void inspect(int value) {
    std::cout << "[Exact int overload] value = " << value << '\n';
}

int main() {
    inspect(5);       // Calls exact int overload
    inspect(4.82);    // Calls generic template<double>
    inspect('^');     // Calls generic template<char>
    return 0;
}
