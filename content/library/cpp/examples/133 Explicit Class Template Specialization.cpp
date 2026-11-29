/*
 * 133 Explicit Class Template Specialization
 * -------------------------------------------
 * Goal: Customize how a class template behaves for one specific type (e.g. int).
 *
 * Key Concepts:
 * - 'template <> class Box<int>' replaces the generic template whenever T is int.
 * - Useful when one type needs special optimization or custom logic.
 */

#include <iostream>

template <typename T>
class Box {
    T value;

public:
    explicit Box(T a) : value(a) {
        std::cout << "Inside generic Box<T>\n";
    }
    T get() const { return value; }
};

// Explicit specialization specifically for int (squares its input):
template <>
class Box<int> {
    int value;

public:
    explicit Box(int a) : value(a * a) {
        std::cout << "Inside specialized Box<int> (squaring value)\n";
    }
    int get() const { return value; }
};

int main() {
    Box<double> d(10.5);
    std::cout << "Box<double>: " << d.get() << "\n\n";

    Box<int> i(5);
    std::cout << "Box<int>: " << i.get() << '\n';
    return 0;
}
