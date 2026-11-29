/*
 * 111 Base Pointers Without Virtual
 * ----------------------------------
 * Goal: See static (compile-time) binding when calling a non-virtual method via Base*.
 *
 * Key Concepts:
 * - A Base* pointer can point to a Derived object.
 * - Without 'virtual', Base* calls Base::display() (determined by pointer type at
 *   compile time), ignoring Derived::display()!
 * - Compare directly with lesson 112 which adds 'virtual'.
 */

#include <iostream>

class Base {
public:
    int varBase = 32;
    void display() const {
        std::cout << "Base::display() -> varBase = " << varBase << '\n';
    }
};

class Derived : public Base {
public:
    int varDerived = 25;
    void display() const {
        std::cout << "Derived::display() -> varDerived = " << varDerived << '\n';
    }
};

int main() {
    Derived objDerived;
    Base* basePtr = &objDerived; // Legal: Derived IS-A Base

    basePtr->varBase = 100;
    basePtr->display(); // Calls Base::display(), NOT Derived::display()!

    Derived* derPtr = &objDerived;
    derPtr->display();  // Calls Derived::display()
    return 0;
}
