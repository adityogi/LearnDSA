/*
 * 101 Private Inheritance Blocking Derived
 * -----------------------------------------
 * Goal: See how private inheritance stops further subclasses from accessing Base members.
 *
 * Key Concepts:
 * - Derived1 inherits Base privately, so i and j become private inside Derived1.
 * - Derived2 (inheriting from Derived1) therefore cannot access i or j directly.
 */

#include <iostream>

class Base {
protected:
    int i = 0, j = 0;

public:
    void set(int a, int b) { i = a; j = b; }
};

class Derived1 : private Base {
    int k = 0;

public:
    void setK() {
        set(3, 4);
        k = i * j;
    }
    void showK() const { std::cout << "Derived1 k = " << k << '\n'; }
};

class Derived2 : public Derived1 {
    int m = 99;

public:
    // void bad() { m = i - j; } // Illegal: i and j were private in Derived1
    void showM() const { std::cout << "Derived2 m = " << m << '\n'; }
};

int main() {
    Derived1 ob1;
    ob1.setK();
    ob1.showK();

    Derived2 ob2;
    ob2.showM();
    return 0;
}
