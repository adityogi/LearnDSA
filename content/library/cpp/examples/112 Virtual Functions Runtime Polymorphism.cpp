/*
 * 112 Virtual Functions Runtime Polymorphism
 * -------------------------------------------
 * Goal: Use 'virtual' and 'override' for runtime polymorphism through a Base pointer.
 *
 * Key Concepts:
 * - Adding 'virtual' in Base makes C++ pick the method matching the ACTUAL runtime
 *   object pointed to—even through a Base* pointer!
 * - Always add 'virtual ~Base() = default;' to polymorphic base classes.
 * - Add 'override' in derived classes so the compiler catches signature typos.
 */

#include <iostream>

class Base {
public:
    virtual ~Base() = default;
    virtual void vfunc() const {
        std::cout << "Base::vfunc()\n";
    }
};

class Derived1 : public Base {
public:
    void vfunc() const override {
        std::cout << "Derived1::vfunc()\n";
    }
};

class Derived2 : public Base {
public:
    void vfunc() const override {
        std::cout << "Derived2::vfunc()\n";
    }
};

int main() {
    Base b;
    Derived1 d1;
    Derived2 d2;

    Base* p = &b;
    p->vfunc(); // Calls Base::vfunc()

    p = &d1;
    p->vfunc(); // Calls Derived1::vfunc() dynamically!

    p = &d2;
    p->vfunc(); // Calls Derived2::vfunc() dynamically!
    return 0;
}
