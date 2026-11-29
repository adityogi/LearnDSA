/*
 * 089 Copy Constructor
 * ---------------------
 * Goal: Understand when a copy constructor runs vs copy assignment (=).
 *
 * Key Concepts:
 * - Number z1(z); and Number z3 = z; BOTH create a new object -> copy constructor runs!
 * - z2 = z; assigns into an ALREADY EXISTING object -> copy assignment runs (not copy ctor).
 * - Take parameter by 'const Number&' so the copy constructor works on const objects too.
 */

#include <iostream>

class Number {
    int value = 0;

public:
    Number() = default;
    explicit Number(int num) : value(num) {}

    Number(const Number& other) : value(other.value) {
        std::cout << "Copy constructor called (copied " << value << ")!\n";
    }

    Number& operator=(const Number& other) {
        std::cout << "Copy assignment operator called!\n";
        value = other.value;
        return *this;
    }

    void display() const {
        std::cout << "Value: " << value << '\n';
    }
};

int main() {
    Number x, z(45), z2;
    x.display();
    z.display();

    Number z1(z);    // Copy constructor
    z1.display();

    z2 = z;          // Copy assignment (z2 already existed)
    z2.display();

    Number z3 = z;   // Copy constructor (z3 is being created!)
    z3.display();
    return 0;
}
