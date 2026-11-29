/*
 * 068 Classes Public And Private Access
 * --------------------------------------
 * Goal: Write your first class with private data and public methods.
 *
 * Key Concepts:
 * - A class bundles data (members) and functions (methods) into one blueprint.
 * - 'private:' members can ONLY be read or edited by the class's own methods.
 * - 'public:' members form the outside interface usable from main().
 * - Member functions can be defined outside the class using ClassName::methodName.
 */

#include <iostream>

class Employee {
private:
    int a = 0, b = 0, c = 0; // Hidden from outside code

public:
    int d = 0, e = 0;        // Accessible from outside code

    void setData(int a1, int b1, int c1); // Prototype inside class
    void getData() const {
        std::cout << "Private: a=" << a << ", b=" << b << ", c=" << c << '\n';
        std::cout << "Public:  d=" << d << ", e=" << e << '\n';
    }
};

void Employee::setData(int a1, int b1, int c1) {
    a = a1;
    b = b1;
    c = c1;
}

int main() {
    Employee alice;
    alice.d = 34; // Legal because d is public
    alice.e = 62;
    // alice.a = 10; // Illegal! 'a' is private

    alice.setData(1, 2, 4);
    alice.getData();
    return 0;
}
