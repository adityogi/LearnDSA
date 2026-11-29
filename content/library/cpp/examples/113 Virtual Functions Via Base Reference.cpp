/*
 * 113 Virtual Functions Via Base Reference
 * -----------------------------------------
 * Goal: Achieve clean runtime polymorphism using a const Base& reference parameter.
 *
 * Key Concepts:
 * - Polymorphism works identically through references (const Base&) as well as pointers!
 * - Passing references avoids raw pointer null-checks.
 */

#include <iostream>

class Base {
public:
    virtual ~Base() = default;
    virtual void vfunc() const {
        std::cout << "This is Base's vfunc().\n";
    }
};

class Derived1 : public Base {
public:
    void vfunc() const override {
        std::cout << "This is Derived1's vfunc().\n";
    }
};

class Derived2 : public Base {
public:
    void vfunc() const override {
        std::cout << "This is Derived2's vfunc().\n";
    }
};

void invoke(const Base& obj) {
    obj.vfunc(); // Dispatches dynamically based on actual object type
}

int main() {
    Base b;
    Derived1 d1;
    Derived2 d2;

    invoke(b);
    invoke(d1);
    invoke(d2);
    return 0;
}
