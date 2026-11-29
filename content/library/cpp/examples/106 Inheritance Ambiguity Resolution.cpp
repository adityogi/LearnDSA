/*
 * 106 Inheritance Ambiguity Resolution
 * -------------------------------------
 * Goal: Resolve ambiguity when two base classes define a method with the same name.
 *
 * Key Concepts:
 * - If Base1 and Base2 both have greet(), calling d.greet() is ambiguous unless
 *   Derived overrides greet() and specifies Base1::greet() or Base2::greet().
 */

#include <iostream>

class EnglishGreeter {
public:
    void greet() const { std::cout << "How are you?\n"; }
};

class HindiGreeter {
public:
    void greet() const { std::cout << "Kaise ho?\n"; }
};

class BilingualGreeter : public EnglishGreeter, public HindiGreeter {
public:
    void greet() const {
        EnglishGreeter::greet(); // Explicitly disambiguate which base method to call
    }
};

int main() {
    BilingualGreeter g;
    g.greet();
    g.HindiGreeter::greet(); // Callers can also qualify explicitly
    return 0;
}
