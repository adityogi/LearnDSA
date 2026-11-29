/*
 * 061 C-Style Character Arrays Basics
 * ------------------------------------
 * Goal: Understand null-terminated char arrays ('\0') used in C and legacy C++.
 *
 * Key Concepts:
 * - A C-string ends with a special '\0' (null) sentinel byte.
 * - Uninitialized trailing elements in partial brace lists (char ch[10] = {'d','a','t','a'})
 *   are zero-filled, automatically supplying '\0'.
 * - Prefer std::string in new C++ code because it manages length and bounds safely.
 */

#include <iostream>

int main() {
    char first[10] = {'d', 'a', 't', 'a', ' '};      // Zero-padded with '\0'
    char second[10] = {'m', 'i', 'n', 'i', 'n', 'g'}; // Zero-padded with '\0'

    std::cout << first << second << '\n';
    return 0;
}
