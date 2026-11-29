/*
 * 132 Class Templates Non-Type Arguments
 * ---------------------------------------
 * Goal: Pass a compile-time integer size directly in template arguments (like std::array).
 *
 * Key Concepts:
 * - Template parameters can be compile-time integers (int Size = 10), not just types!
 * - Bounds checking inside operator[] protects against out-of-range access.
 */

#include <iostream>
#include <stdexcept>

template <typename T = int, int Size = 5>
class SafeArray {
    T arr[Size]{};

public:
    int length() const { return Size; }

    T& operator[](int index) {
        if (index < 0 || index >= Size) {
            throw std::out_of_range("Index out of bounds!");
        }
        return arr[index];
    }
};

int main() {
    SafeArray<int, 4> intArr;
    for (int i = 0; i < intArr.length(); i++) intArr[i] = (i + 1) * 10;

    SafeArray<double> defaultSizeDoubles; // Uses default Size = 5
    for (int i = 0; i < defaultSizeDoubles.length(); i++) {
        defaultSizeDoubles[i] = i / 2.0;
    }

    std::cout << "intArr[2] = " << intArr[2] << '\n';
    std::cout << "defaultSizeDoubles[3] = " << defaultSizeDoubles[3] << '\n';

    try {
        intArr[10] = 99; // Caught safely by bounds check
    } catch (const std::out_of_range& e) {
        std::cout << "Caught safely: " << e.what() << '\n';
    }
    return 0;
}
