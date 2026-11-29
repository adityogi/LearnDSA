/*
 * 116 Pure Virtual Functions Number Bases
 * ----------------------------------------
 * Goal: Display the same integer in decimal, hexadecimal, and octal via pure virtual dispatch.
 *
 * Key Concepts:
 * - Stream manipulators std::dec, std::hex, and std::oct change number base formatting.
 * - Polymorphic NumberDisplay base defines a shared setVal() and pure virtual show().
 */

#include <iostream>

class NumberDisplay {
protected:
    int val = 0;

public:
    virtual ~NumberDisplay() = default;
    void setVal(int i) { val = i; }
    virtual void show() const = 0;
};

class DecDisplay : public NumberDisplay {
public:
    void show() const override { std::cout << "Decimal: " << std::dec << val << '\n'; }
};

class HexDisplay : public NumberDisplay {
public:
    void show() const override { std::cout << "Hex:     0x" << std::hex << val << std::dec << '\n'; }
};

class OctDisplay : public NumberDisplay {
public:
    void show() const override { std::cout << "Octal:   0" << std::oct << val << std::dec << '\n'; }
};

int main() {
    DecDisplay d;
    HexDisplay h;
    OctDisplay o;

    NumberDisplay* printers[] = {&d, &h, &o};
    for (NumberDisplay* p : printers) {
        p->setVal(20);
        p->show();
    }
    return 0;
}
