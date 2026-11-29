/*
 * 135 Vector Insert And Pop Operations
 * -------------------------------------
 * Goal: Practice vector constructors, pop_back(), and iterator-based insert().
 *
 * Key Concepts:
 * - std::vector<int> v3(6, 3) creates 6 copies of 3.
 * - Always check !v.empty() before calling v.pop_back().
 * - Iterators (v.begin() + idx) specify positions for insert() and erase().
 */

#include <iostream>
#include <vector>

template <typename T>
void display(const std::vector<T>& v) {
    for (const T& elem : v) std::cout << elem << ' ';
    std::cout << '\n';
}

int main() {
    std::vector<int> v = {10, 20, 30, 40};
    std::cout << "Initial: "; display(v);

    if (!v.empty()) v.pop_back(); // Removes 40
    std::cout << "After pop_back: "; display(v);

    v.insert(v.begin(), 82);      // Insert 82 at front
    v.insert(v.begin() + 1, 11);  // Insert 11 at index 1
    v.insert(v.begin() + 2, 3, 50); // Insert three copies of 50 at index 2
    std::cout << "After inserts: "; display(v);

    std::vector<int> repeated(5, 3);
    std::cout << "vector<int>(5, 3): "; display(repeated);
    return 0;
}
