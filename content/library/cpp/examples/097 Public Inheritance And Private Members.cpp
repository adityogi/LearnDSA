/*
 * 097 Public Inheritance And Private Members
 * -----------------------------------------
 * Goal: Access private base class data indirectly through inherited public getters.
 *
 * Key Concepts:
 * - A derived class inherits private members in memory, but must access them through
 *   the base class's public/protected methods rather than directly by name.
 */

#include <iostream>

class Base {
    int data1 = 0; // Private to Base (not directly accessible in Derived)

public:
    int data2 = 0;

    void setData() {
        data1 = 10;
        data2 = 20;
    }

    int getData1() const { return data1; }
    int getData2() const { return data2; }
};

class Derived : public Base {
    int data3 = 0;

public:
    void process() {
        data3 = data2 * getData1(); // Uses getter for private data1
    }

    void display() const {
        std::cout << "data1=" << getData1() << ", data2=" << data2
                  << ", data3=" << data3 << '\n';
    }
};

int main() {
    Derived der;
    der.setData();
    der.process();
    der.display();
    return 0;
}
