/*
 * 094 The This Pointer
 * ---------------------
 * Goal: Use 'this' to refer to the current object instance and resolve parameter shadowing.
 *
 * Key Concepts:
 * - Inside every non-static member function, 'this' is a pointer to the calling object.
 * - 'this->a = a;' distinguishes the member field 'a' from a parameter named 'a'.
 * - Returning '*this' also enables method chaining (obj.set(7).add(3)).
 */

#include <iostream>

class Box {
    int a = 0;

public:
    Box& setData(int a) {
        this->a = a;
        return *this;
    }

    Box& add(int delta) {
        this->a += delta;
        return *this;
    }

    void getData() const {
        std::cout << "The value of a is " << a << '\n';
    }
};

int main() {
    Box obj;
    obj.setData(7).add(3).getData(); // Method chaining enabled by returning *this
    return 0;
}
