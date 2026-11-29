/*
 * 134 Vector Basics Push And Iterate
 * -----------------------------------
 * Goal: Use std::vector—the go-to dynamic array in the C++ Standard Template Library (STL).
 *
 * Key Concepts:
 * - STL has 3 pillars: Containers (vector, map), Iterators, and Algorithms (sort, find).
 * - std::vector grows automatically with push_back() and knows its size via .size().
 */

#include <cctype>
#include <iostream>
#include <vector>

int main() {
    std::vector<char> letters(10); // 10 chars initialized to '\0'
    for (size_t i = 0; i < letters.size(); i++) {
        letters[i] = static_cast<char>('a' + i);
    }

    std::cout << "Initial size=" << letters.size() << ": ";
    for (char ch : letters) std::cout << ch << ' ';
    std::cout << '\n';

    // Grow dynamically with push_back
    for (int i = 0; i < 6; i++) {
        letters.push_back(static_cast<char>('k' + i));
    }

    std::cout << "Expanded size=" << letters.size() << ", uppercased: ";
    for (char& ch : letters) {
        ch = static_cast<char>(std::toupper(static_cast<unsigned char>(ch)));
        std::cout << ch << ' ';
    }
    std::cout << '\n';
    return 0;
}
