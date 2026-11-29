/*
 * 127 Function Templates Swap
 * ----------------------------
 * Goal: Replace duplicate overloaded functions with ONE generic function template.
 *
 * Key Concepts:
 * - 'template <typename T>' lets T stand for any type (int, double, char, std::string).
 * - The compiler automatically generates specialized code for each type you pass!
 */

#include <iostream>
#include <string>

template <typename T>
void swapValues(T& a, T& b) {
    T temp = a;
    a = b;
    b = temp;
}

int main() {
    int i = 10, j = 20;
    double x = 10.1, y = 23.3;
    std::string s1 = "first", s2 = "second";

    swapValues(i, j);
    swapValues(x, y);
    swapValues(s1, s2);

    std::cout << "Swapped ints:    " << i << ' ' << j << '\n';
    std::cout << "Swapped doubles: " << x << ' ' << y << '\n';
    std::cout << "Swapped strings: " << s1 << ' ' << s2 << '\n';
    return 0;
}
