/*
 * 138 Searching In A List With Find
 * ----------------------------------
 * Goal: Search any STL container for a target value using std::find from <algorithm>.
 *
 * Key Concepts:
 * - std::find(begin, end, target) returns an iterator to the match, or end() if missing.
 * - Works uniformly across vector, list, array, and deque.
 */

#include <algorithm>
#include <iostream>
#include <list>

int main() {
    std::list<int> myList = {1, 2, 3, 4, 5};
    int target = 3;

    auto it = std::find(myList.begin(), myList.end(), target);
    if (it != myList.end()) {
        std::cout << "Element " << target << " is present in the list.\n";
    } else {
        std::cout << "Element " << target << " is NOT present in the list.\n";
    }
    return 0;
}
