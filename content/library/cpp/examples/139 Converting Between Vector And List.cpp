/*
 * 139 Converting Between Vector And List
 * ---------------------------------------
 * Goal: Convert cleanly between std::list and std::vector using range constructors.
 *
 * Key Concepts:
 * - Every standard container can be constructed from an iterator pair: (begin, end).
 */

#include <iostream>
#include <list>
#include <vector>

int main() {
    std::list<int> listNums = {11, 12, 13, 14, 15};

    // Range constructor copies list elements into a contiguous vector
    std::vector<int> vecNums(listNums.begin(), listNums.end());
    std::cout << "Vector from list: ";
    for (int x : vecNums) std::cout << x << ' ';
    std::cout << '\n';

    // Convert back from vector to a new list
    std::list<int> backToList(vecNums.begin(), vecNums.end());
    std::cout << "List from vector: ";
    for (int x : backToList) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
