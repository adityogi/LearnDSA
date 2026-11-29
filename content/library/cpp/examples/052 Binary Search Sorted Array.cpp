/*
 * 052 Binary Search Sorted Array
 * -------------------------------
 * Goal: Sort a vector and locate a target element in O(log n) steps.
 *
 * Key Concepts:
 * - Binary search REQUIRES sorted data.
 * - mid = left + (right - left) / 2 safely avoids integer overflow.
 * - Each comparison discards half the remaining candidate range.
 *
 * Sample Input:
 * 5
 * 9 1 7 3 5
 * 7
 */

#include <algorithm>
#include <iostream>
#include <vector>

int binarySearch(const std::vector<int>& sorted, int target) {
    int left = 0;
    int right = static_cast<int>(sorted.size()) - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (sorted[mid] == target) return mid;
        if (sorted[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1; // Not found
}

int main() {
    int n = 0;
    std::cout << "Enter array size: ";
    if (!(std::cin >> n) || n <= 0) return 1;

    std::vector<int> nums(n);
    std::cout << "Enter " << n << " numbers: ";
    for (int& x : nums) {
        if (!(std::cin >> x)) return 1;
    }

    std::sort(nums.begin(), nums.end());
    std::cout << "Sorted array: ";
    for (int x : nums) std::cout << x << ' ';
    std::cout << '\n';

    int target = 0;
    std::cout << "Enter value to search: ";
    if (!(std::cin >> target)) return 1;

    int index = binarySearch(nums, target);
    if (index != -1) std::cout << "Found at sorted index " << index << '\n';
    else std::cout << "Target not present.\n";

    return 0;
}
