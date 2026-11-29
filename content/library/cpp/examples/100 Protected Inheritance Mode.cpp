/*
 * 100 Protected Inheritance Mode
 * -------------------------------
 * Goal: See how ': protected Base' turns Base's public methods into protected members.
 *
 * Key Concepts:
 * - Public methods of Base become protected in Derived: Derived and its subclasses
 *   can call them, while external code (main) cannot.
 */

#include <iostream>

class Base {
protected:
    int i = 0, j = 0;

public:
    void setIJ(int a, int b) { i = a; j = b; }
    void showIJ() const { std::cout << "i=" << i << ", j=" << j << '\n'; }
};

class Derived : protected Base {
    int k = 0;

public:
    void setK() {
        setIJ(10, 12); // Accessible inside Derived
        k = i * j;
    }

    void showAll() const {
        std::cout << "k=" << k << ", ";
        showIJ();      // Accessible inside Derived
    }
};

int main() {
    Derived ob;
    // ob.setIJ(2, 3); // Illegal: setIJ is protected in Derived
    // ob.showIJ();    // Illegal: showIJ is protected in Derived
    ob.setK();
    ob.showAll();
    return 0;
}
