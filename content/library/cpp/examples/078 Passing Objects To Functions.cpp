/*
 * 078 Passing Objects To Functions
 * ---------------------------------
 * Goal: Pass class objects as arguments to member and helper functions.
 *
 * Key Concepts:
 * - Objects can be passed into functions just like ints or strings.
 * - Use 'const ClassName&' to read objects without making unnecessary copies.
 */

#include <iostream>

class ComplexNumber {
    int real = 0;
    int imag = 0;

public:
    void setData(int r, int i) {
        real = r;
        imag = i;
    }

    void setBySum(const ComplexNumber& c1, const ComplexNumber& c2) {
        real = c1.real + c2.real;
        imag = c1.imag + c2.imag;
    }

    void print() const {
        std::cout << real << " + " << imag << "i\n";
    }
};

int main() {
    ComplexNumber c1, c2, sum;
    c1.setData(4, 5);
    c2.setData(2, 8);

    std::cout << "c1 = "; c1.print();
    std::cout << "c2 = "; c2.print();

    sum.setBySum(c1, c2);
    std::cout << "c1 + c2 = "; sum.print();
    return 0;
}
