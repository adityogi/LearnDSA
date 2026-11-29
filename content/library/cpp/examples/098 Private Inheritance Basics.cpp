/*
 * 098 Private Inheritance Basics
 * -------------------------------
 * Goal: Observe how ': private Base' turns Base's public interface private in Derived.
 *
 * Key Concepts:
 * - With private inheritance, main() CANNOT call der.setData() directly.
 * - Derived CAN still call setData() inside its own methods (like process()).
 */

#include <iostream>

class Base {
    int data1 = 0;

public:
    int data2 = 0;
    void setData() { data1 = 10; data2 = 20; }
    int getData1() const { return data1; }
};

class Derived : private Base {
    int data3 = 0;

public:
    void process() {
        setData(); // Allowed inside Derived
        data3 = data2 * getData1();
    }

    void display() const {
        std::cout << "data1=" << getData1() << ", data2=" << data2
                  << ", data3=" << data3 << '\n';
    }
};

int main() {
    Derived der;
    // der.setData(); // Illegal: setData() became private inside Derived
    der.process();
    der.display();
    return 0;
}
