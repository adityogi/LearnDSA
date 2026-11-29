/*
 * 060 Function Pointers Callback
 * -------------------------------
 * Goal: Pass a function as an argument (callback) using a function pointer.
 *
 * Key Concepts:
 * - 'bool (*cmp)(const std::string&, const std::string&)' declares a function pointer.
 * - Callbacks let a function customize behavior (e.g., custom equality or sorting rules).
 */

#include <iostream>
#include <string>

bool exactEqual(const std::string& a, const std::string& b) {
    return a == b;
}

void checkStrings(const std::string& a, const std::string& b,
                  bool (*cmp)(const std::string&, const std::string&)) {
    std::cout << "Testing '" << a << "' vs '" << b << "': ";
    std::cout << (cmp(a, b) ? "Equal" : "Not Equal") << '\n';
}

int main() {
    checkStrings("hello", "hello", exactEqual);
    checkStrings("hello", "world", exactEqual);
    return 0;
}
