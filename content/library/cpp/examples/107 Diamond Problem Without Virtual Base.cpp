/*
 * 107 Diamond Problem Without Virtual Base
 * -----------------------------------------
 * Goal: Understand the "Diamond Problem" when two parent classes inherit from the same base.
 *
 * Key Concepts:
 * - Without 'virtual' inheritance, Derived3 contains TWO separate copies of Base::i
 *   (one via Derived1, one via Derived2), so ob.i is ambiguous!
 * - Lesson 108 shows how 'virtual public Base' solves this cleanly.
 */

#include <iostream>

class Base {
public:
    int i = 0;
};

class Derived1 : public Base {
public:
    int j = 0;
};

class Derived2 : public Base {
public:
    int k = 0;
};

// Diamond: Derived3 inherits Base twice (through Derived1 and Derived2).
class Derived3 : public Derived1, public Derived2 {
public:
    int sum = 0;
};

int main() {
    Derived3 ob;
    // ob.i = 10; // Error: ambiguous! Which copy of Base::i?
    ob.Derived1::i = 10; // Scope resolution selects Derived1's copy
    ob.j = 20;
    ob.k = 30;
    ob.sum = ob.Derived1::i + ob.j + ob.k;

    std::cout << "i=" << ob.Derived1::i << ", j=" << ob.j
              << ", k=" << ob.k << ", sum=" << ob.sum << '\n';
    return 0;
}
