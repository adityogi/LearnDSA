/*
 * 109 Constructor Order In Multiple Inheritance
 * ----------------------------------------------
 * Goal: Observe exact construction and destruction order across inherited classes.
 *
 * Key Concepts:
 * - Constructors run in inheritance order: Base1 -> Base2 -> Derived.
 * - Destructors run in exact REVERSE order: ~Derived -> ~Base2 -> ~Base1.
 */

#include <iostream>

class Base1 {
public:
    Base1() { std::cout << "1. Constructing Base1\n"; }
    ~Base1() { std::cout << "6. Destructing Base1\n"; }
};

class Base2 {
public:
    Base2() { std::cout << "2. Constructing Base2\n"; }
    ~Base2() { std::cout << "5. Destructing Base2\n"; }
};

class Derived : public Base1, public Base2 {
public:
    Derived() { std::cout << "3. Constructing Derived\n"; }
    ~Derived() { std::cout << "4. Destructing Derived\n"; }
};

int main() {
    Derived ob;
    (void)ob;
    return 0;
}
