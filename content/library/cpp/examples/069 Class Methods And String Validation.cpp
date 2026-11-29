/*
 * 069 Class Methods And String Validation
 * ----------------------------------------
 * Goal: Practice encapsulation by building a BinaryString class that validates
 *       input and computes its one's complement.
 *
 * Key Concepts:
 * - Keeping the underlying string private ensures methods maintain valid state.
 * - A helper method can validate characters ('0' and '1') before flipping bits.
 *
 * Sample Input:
 * 10110
 */

#include <iostream>
#include <string>

class BinaryString {
    std::string bits; // Private by default inside a class

public:
    void read() {
        std::cout << "Enter a binary number: ";
        std::cin >> bits;
    }

    bool isValid() const {
        for (char c : bits) {
            if (c != '0' && c != '1') return false;
        }
        return !bits.empty();
    }

    void onesComplement() {
        if (!isValid()) {
            std::cout << "Incorrect binary format.\n";
            return;
        }
        for (char& c : bits) {
            c = (c == '1') ? '0' : '1';
        }
        std::cout << "One's complement: " << bits << '\n';
    }
};

int main() {
    BinaryString b;
    b.read();
    b.onesComplement();
    return 0;
}
