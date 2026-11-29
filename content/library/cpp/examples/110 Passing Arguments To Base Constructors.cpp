/*
 * 110 Passing Arguments To Base Constructors
 * -------------------------------------------
 * Goal: Forward constructor arguments from a Derived class to Base constructors.
 *
 * Key Concepts:
 * - Syntax: Derived(int a, int b, int c) : Base1(a), Base2(b), derivedVal(c) {}
 * - Base class constructors always finish BEFORE the Derived constructor body runs.
 */

#include <iostream>

class Base1 {
    int data1;
public:
    explicit Base1(int i) : data1(i) {
        std::cout << "Base1 constructor (data1=" << data1 << ")\n";
    }
    int get1() const { return data1; }
};

class Base2 {
    int data2;
public:
    explicit Base2(int i) : data2(i) {
        std::cout << "Base2 constructor (data2=" << data2 << ")\n";
    }
    int get2() const { return data2; }
};

class Derived : public Base1, public Base2 {
    int derivedVal;
public:
    Derived(int a, int b, int c) : Base1(a), Base2(b), derivedVal(c) {
        std::cout << "Derived constructor (derivedVal=" << derivedVal << ")\n";
    }
    void show() const {
        std::cout << "Values: " << get1() << ", " << get2() << ", " << derivedVal << '\n';
    }
};

int main() {
    Derived d(10, 20, 30);
    d.show();
    return 0;
}
