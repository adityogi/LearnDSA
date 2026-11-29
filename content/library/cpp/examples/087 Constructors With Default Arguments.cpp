/*
 * 087 Constructors With Default Arguments
 * ----------------------------------------
 * Goal: Simplify overloaded constructors by giving parameters default values.
 *
 * Key Concepts:
 * - Simple(int a, int b = 9) handles both Simple(2, 5) and Simple(8).
 */

#include <iostream>

class Simple {
    int data1;
    int data2;

public:
    explicit Simple(int a, int b = 9) : data1(a), data2(b) {}

    void printData() const {
        std::cout << "data1 = " << data1 << ", data2 = " << data2 << '\n';
    }
};

int main() {
    Simple s1(2, 5);
    Simple s2(8); // Uses default b = 9

    s1.printData();
    s2.printData();
    return 0;
}
