/*
 * 051 Selection Sort Array
 * -------------------------
 * Goal: Sort elements descending (or ascending) by selecting the extreme element each pass.
 *
 * Key Concepts:
 * - For each position i, find the largest element in [i..n-1] and swap it into index i.
 * - Performs at most O(n) swaps, with O(n^2) comparisons.
 *
 * Sample Input:
 * 5
 * 10 4 25 8 15
 */

#include <iostream>
#include <utility>
#include <vector>

void selectionSortDescending(std::vector<int>& nums) {
    const int n = static_cast<int>(nums.size());
    for (int i = 0; i < n - 1; i++) {
        int bestIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (nums[j] > nums[bestIdx]) {
                bestIdx = j;
            }
        }
        if (bestIdx != i) {
            std::swap(nums[i], nums[bestIdx]);
        }
    }
}

int main() {
    int n = 0;
    std::cout << "Enter size of array: ";
    if (!(std::cin >> n) || n <= 0) return 1;

    std::vector<int> nums(n);
    std::cout << "Enter " << n << " integers: ";
    for (int& x : nums) {
        if (!(std::cin >> x)) return 1;
    }

    selectionSortDescending(nums);

    std::cout << "Sorted descending: ";
    for (int x : nums) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
