/*
 * 080 Friend Class And Member Functions
 * --------------------------------------
 * Goal: Grant friendship to specific methods of another class (or the whole class),
 *       using forward declarations.
 *
 * Key Concepts:
 * - A forward declaration (class ComplexNumber;) tells Calculator the type exists
 *   before ComplexNumber is fully defined.
 * - Define Calculator's method bodies AFTER ComplexNumber so they can see its fields.
 */

#include <iostream>

class ComplexNumber; // Forward declaration

class Calculator {
public:
    int sumReal(const ComplexNumber& c1, const ComplexNumber& c2) const;
    int sumImag(const ComplexNumber& c1, const ComplexNumber& c2) const;
};

class ComplexNumber {
    int a = 0, b = 0;

    // Declare specific member functions (or the entire Calculator class) as friends:
    friend int Calculator::sumReal(const ComplexNumber&, const ComplexNumber&) const;
    friend int Calculator::sumImag(const ComplexNumber&, const ComplexNumber&) const;

public:
    ComplexNumber(int n1, int n2) : a(n1), b(n2) {}
    void print() const { std::cout << a << " + " << b << "i\n"; }
};

int Calculator::sumReal(const ComplexNumber& c1, const ComplexNumber& c2) const {
    return c1.a + c2.a;
}

int Calculator::sumImag(const ComplexNumber& c1, const ComplexNumber& c2) const {
    return c1.b + c2.b;
}

int main() {
    ComplexNumber c1(5, 2), c2(1, 4);
    Calculator calc;

    c1.print();
    c2.print();
    std::cout << "Real sum: " << calc.sumReal(c1, c2) << '\n';
    std::cout << "Imaginary sum: " << calc.sumImag(c1, c2) << '\n';
    return 0;
}
