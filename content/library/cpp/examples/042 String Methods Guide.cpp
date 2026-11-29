/*
 * 042 String Methods Guide
 * -------------------------
 * Goal: Tour essential std::string operations in <string>.
 *
 * Key Concepts:
 * - size()/length(), empty(), front(), back(), at() (bounds-checked) vs [].
 * - Append (+=, append), push_back/pop_back, insert, erase, replace.
 * - Searching with find()/rfind() returns std::string::npos when missing.
 * - substr(start, count) extracts a slice without mutating the original.
 */

#include <iostream>
#include <string>

int main() {
    std::string text = "Hello";
    std::cout << "Start: " << text << " (size=" << text.size() << ")\n";
    std::cout << std::boolalpha << "Empty? " << text.empty() << '\n';

    std::cout << "First char [0]: " << text[0] << ", at(1): " << text.at(1)
              << ", back(): " << text.back() << '\n';

    text += " World";
    text.append("!");
    std::cout << "Appended: " << text << '\n';

    text.insert(5, ",");
    std::cout << "After insert(5, comma): " << text << '\n';
    text.erase(5, 1);
    text.replace(6, 5, "C++");
    std::cout << "After replace: " << text << '\n';

    std::string sentence = "C++ is fun, and C++ is useful.";
    std::cout << "First 'C++' at " << sentence.find("C++")
              << ", last at " << sentence.rfind("C++") << '\n';
    if (sentence.find("Java") == std::string::npos) {
        std::cout << "'Java' was not found (returned string::npos).\n";
    }
    std::cout << "substr(0, 3): " << sentence.substr(0, 3) << '\n';

    return 0;
}
