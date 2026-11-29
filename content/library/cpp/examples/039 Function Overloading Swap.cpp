/*
 * 039 Function Overloading Swap
 * ------------------------------
 * Goal: Overload a reference-based swap function for multiple data types.
 *
 * Key Concepts:
 * - Overloading lets you reuse swapValues() for int, double, and char.
 * - Later in templates (lesson 127), you will see how a single template replaces
 *   these repetitive overloads!
 */

#include <iostream>

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

void swapValues(double& a, double& b) {
    double temp = a;
    a = b;
    b = temp;
}

void swapValues(char& a, char& b) {
    char temp = a;
    a = b;
    b = temp;
}

int main() {
    int i = 10, j = 20;
    double x = 10.1, y = 23.3;
    char a = 'x', b = 'z';

    swapValues(i, j);
    swapValues(x, y);
    swapValues(a, b);

    std::cout << "Swapped ints: " << i << ' ' << j << '\n';
    std::cout << "Swapped doubles: " << x << ' ' << y << '\n';
    std::cout << "Swapped chars: " << a << ' ' << b << '\n';
    return 0;
}
