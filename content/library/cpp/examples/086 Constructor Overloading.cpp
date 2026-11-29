/*
 * 086 Constructor Overloading
 * ----------------------------
 * Goal: Provide multiple constructors so objects can be built with 0, 1, or 2 arguments.
 *
 * Key Concepts:
 * - Like normal functions, constructors can be overloaded by parameter list.
 */

#include <iostream>

class Complex {
    int a, b;

public:
    Complex() : a(0), b(0) {}
    explicit Complex(int x) : a(x), b(0) {}
    Complex(int x, int y) : a(x), b(y) {}

    void print() const {
        std::cout << "Complex number: " << a << " + " << b << "i\n";
    }
};

int main() {
    Complex c1(3, 6);
    Complex c2(2);
    Complex c3;

    c1.print();
    c2.print();
    c3.print();
    return 0;
}
