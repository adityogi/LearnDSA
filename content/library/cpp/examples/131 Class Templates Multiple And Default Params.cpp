/*
 * 131 Class Templates Multiple And Default Params
 * ------------------------------------------------
 * Goal: Define class templates with multiple type parameters and default type arguments.
 *
 * Key Concepts:
 * - Syntax: template <typename T1 = int, typename T2 = double>
 * - Using empty angle brackets Pair<> selects all default template types.
 */

#include <iostream>
#include <string>

template <typename T1 = int, typename T2 = double, typename T3 = char>
class Triple {
    T1 first;
    T2 second;
    T3 third;

public:
    Triple(T1 a, T2 b, T3 c) : first(a), second(b), third(c) {}

    void display() const {
        std::cout << "Triple(" << first << ", " << second << ", " << third << ")\n";
    }
};

int main() {
    Triple<> defaultTriple(36, 2.715, '@'); // Uses <int, double, char>
    defaultTriple.display();

    Triple<std::string, int, bool> customTriple("Score", 98, true);
    customTriple.display();
    return 0;
}
