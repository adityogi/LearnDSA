/*
 * 081 Friend Function Across Two Classes
 * ---------------------------------------
 * Goal: Use a single friend function to combine private members from two classes.
 *
 * Key Concepts:
 * - Declare ClassB beforehand so ClassA's friend signature recognizes ClassB.
 * - Both classes explicitly declare add(const ClassA&, const ClassB&) as a friend.
 */

#include <iostream>

class ClassB; // Forward declaration

class ClassA {
    int numA;
    friend int add(const ClassA& a, const ClassB& b);

public:
    ClassA() : numA(12) {}
};

class ClassB {
    int numB;
    friend int add(const ClassA& a, const ClassB& b);

public:
    ClassB() : numB(8) {}
};

int add(const ClassA& a, const ClassB& b) {
    return a.numA + b.numB;
}

int main() {
    ClassA objA;
    ClassB objB;
    std::cout << "Sum of private members = " << add(objA, objB) << '\n';
    return 0;
}
