/*
 * 050 Bubble Sort Array
 * ----------------------
 * Goal: Sort numbers ascending by repeatedly swapping adjacent out-of-order pairs.
 *
 * Key Concepts:
 * - Each pass bubbles the largest remaining value to the end of the unsorted prefix.
 * - Early-exit optimization: if a full pass makes zero swaps, the vector is sorted!
 * - Time complexity: O(n^2) worst case, O(n) best case (already sorted).
 *
 * Sample Input:
 * 5
 * 64 34 25 12 22
 */

#include <iostream>
#include <utility>
#include <vector>

int main() {
    int n = 0;
    std::cout << "Enter number of elements: ";
    if (!(std::cin >> n) || n <= 0) return 1;

    std::vector<int> nums(n);
    std::cout << "Enter " << n << " numbers: ";
    for (int& x : nums) {
        if (!(std::cin >> x)) return 1;
    }

    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (nums[j] > nums[j + 1]) {
                std::swap(nums[j], nums[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break; // Already sorted
    }

    std::cout << "Sorted ascending: ";
    for (int x : nums) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
