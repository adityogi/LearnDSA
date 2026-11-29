/*
 * 067 Dynamic Memory New And Delete
 * ----------------------------------
 * Goal: Allocate single objects and arrays on the heap safely and free them properly.
 *
 * Key Concepts:
 * - 'new T' allocates on the heap and returns a pointer; pair it with 'delete ptr'.
 * - 'new T[n]' allocates a dynamic array; pair it with 'delete[] arr' and set nullptr.
 * - Pitfall: NEVER write past array bounds (index n) or read memory after delete[]!
 * - In everyday C++, prefer std::vector and std::unique_ptr to avoid manual delete bugs.
 */

#include <iostream>

int main() {
    int* p = new int(60);
    std::cout << "Heap int *p = " << *p << '\n';
    delete p;
    p = nullptr;

    // Allocate an array of 4 integers on the heap.
    const int size = 4;
    int* arr = new int[size]{6, 7, 8, 9};

    std::cout << "Heap array elements: ";
    for (int i = 0; i < size; i++) {
        std::cout << arr[i] << ' ';
    }
    std::cout << '\n';

    // Always pair new[] with delete[] and never dereference arr afterward!
    delete[] arr;
    arr = nullptr;

    return 0;
}
