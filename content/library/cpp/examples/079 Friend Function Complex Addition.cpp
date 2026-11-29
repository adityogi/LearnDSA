/*
 * 079 Friend Function Complex Addition
 * -------------------------------------
 * Goal: Allow a non-member function access to private class data using 'friend'.
 *
 * Key Concepts:
 * - A friend function is NOT a member method, yet it can access private members.
 * - Friend declarations belong inside the class (either under public or private).
 * - Use friend functions sparingly so encapsulation stays clean.
 */

#include <iostream>

class ComplexNumber {
    int real = 0;
    int imag = 0;

    // Non-member function granted access to private members
    friend ComplexNumber addComplex(const ComplexNumber& o1, const ComplexNumber& o2);

public:
    ComplexNumber() = default;
    ComplexNumber(int r, int i) : real(r), imag(i) {}

    void print() const {
        std::cout << real << " + " << imag << "i\n";
    }
};

ComplexNumber addComplex(const ComplexNumber& o1, const ComplexNumber& o2) {
    return ComplexNumber(o1.real + o2.real, o1.imag + o2.imag);
}

int main() {
    ComplexNumber c1(5, 2), c2(1, 4);
    c1.print();
    c2.print();

    ComplexNumber c3 = addComplex(c1, c2);
    std::cout << "Sum: ";
    c3.print();
    return 0;
}
