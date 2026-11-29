/*
 * 063 String Compare With Pointers
 * ---------------------------------
 * Goal: Compare two C-strings character by character using pointers.
 *
 * Key Concepts:
 * - Walk both pointers together while neither reaches '\0' and characters match.
 * - Comparing two std::string values in modern C++ is simply 's1 == s2'.
 */

#include <iostream>

bool areCStringEqual(const char* a, const char* b) {
    while (*a != '\0' && *b != '\0') {
        if (*a != *b) return false;
        a++;
        b++;
    }
    return *a == *b; // True only if BOTH reached '\0' at the same time
}

int main() {
    std::cout << std::boolalpha;
    std::cout << "apple == apple:  " << areCStringEqual("apple", "apple") << '\n';
    std::cout << "apple == apples: " << areCStringEqual("apple", "apples") << '\n';
    return 0;
}
