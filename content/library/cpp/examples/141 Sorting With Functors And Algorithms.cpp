/*
 * 141 Sorting With Functors And Algorithms
 * -----------------------------------------
 * Goal: Sort containers ascending and descending using std::sort and std::greater<>.
 *
 * Key Concepts:
 * - A functor (function object) wraps a callable rule in a class/struct.
 * - <functional> provides std::greater<int>() to reverse sort order in O(n log n).
 */

#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> arr = {1, 4, 32, 65, 3, 98, 11};

    std::sort(arr.begin(), arr.end());
    std::cout << "Ascending:  ";
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\n';

    std::sort(arr.begin(), arr.end(), std::greater<int>());
    std::cout << "Descending: ";
    for (int x : arr) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
