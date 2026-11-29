/*
 * 137 List Operations Sort Merge Reverse
 * ---------------------------------------
 * Goal: Use std::list's built-in pop_front, remove, sort, merge, and reverse methods.
 *
 * Key Concepts:
 * - std::list has its own .sort() method because std::sort requires random access iterators.
 * - Merging two sorted lists produces a single sorted list in linear time.
 */

#include <iostream>
#include <list>

void display(const std::list<int>& ls) {
    for (int val : ls) std::cout << val << ' ';
    std::cout << '\n';
}

int main() {
    std::list<int> list1 = {1, 2, 3};
    std::list<int> list2 = {13, 29, 7, 3, 42, 6};

    std::cout << "list2 initial: "; display(list2);
    list2.pop_back();
    list2.pop_front();
    list2.remove(3); // Removes all occurrences of value 3
    list2.sort();
    std::cout << "list2 sorted after edits: "; display(list2);

    list1.sort();
    list1.merge(list2); // Moves sorted elements from list2 into list1
    std::cout << "Merged list1: "; display(list1);

    list1.reverse();
    std::cout << "Reversed: "; display(list1);
    return 0;
}
