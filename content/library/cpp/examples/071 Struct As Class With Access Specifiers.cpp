/*
 * 071 Struct As Class With Access Specifiers
 * -------------------------------------------
 * Goal: See that a C++ struct can hold member functions and private sections too.
 *
 * Key Concepts:
 * - The ONLY difference between struct and class is default visibility:
 *   struct members default to public; class members default to private.
 * - Prefer 'struct' for simple passive data bundles and 'class' when hiding invariants.
 */

#include <iostream>
#include <string>

struct TextBuilder {
    // Public by default inside struct
    void append(const std::string& part) {
        text += part;
    }
    void show() const {
        std::cout << text << '\n';
    }

private:
    std::string text; // Explicitly hidden private member
};

int main() {
    TextBuilder msg;
    msg.append("Hello ");
    msg.append("there!");
    msg.show();
    return 0;
}
