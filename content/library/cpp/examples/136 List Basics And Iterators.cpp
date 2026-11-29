/*
 * 136 List Basics And Iterators
 * ------------------------------
 * Goal: Traverse and modify a doubly linked list (std::list) using iterators.
 *
 * Key Concepts:
 * - std::list supports O(1) push_front/push_back and bidirectional iteration (++ and --).
 * - Unlike vector, std::list does NOT support random-access indexing like lst[3].
 */

#include <iostream>
#include <list>

int main() {
    std::list<int> lst;
    for (int i = 0; i < 6; i++) lst.push_back(i);

    std::cout << "Size = " << lst.size() << ", forward: ";
    for (auto it = lst.begin(); it != lst.end(); ++it) {
        std::cout << *it << ' ';
    }
    std::cout << '\n';

    // Modify elements in place via iterator
    for (int& val : lst) val += 100;

    std::cout << "Modified backward (reverse iterator): ";
    for (auto rit = lst.rbegin(); rit != lst.rend(); ++rit) {
        std::cout << *rit << ' ';
    }
    std::cout << '\n';
    return 0;
}
