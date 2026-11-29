/*
 * 130 Class Templates Basics
 * ---------------------------
 * Goal: Build a reusable generic SimpleVector<T> class that computes dot products.
 *
 * Key Concepts:
 * - Class templates parameterize data fields and methods by type T.
 * - Rule of Three/Five: manage dynamic memory cleanly with destructor (or use std::vector).
 */

#include <iostream>
#include <vector>

template <typename T>
class SimpleVector {
    std::vector<T> data;

public:
    explicit SimpleVector(int size) : data(size, T{}) {}

    T& operator[](int index) { return data[index]; }
    const T& operator[](int index) const { return data[index]; }

    T dotProduct(const SimpleVector<T>& other) const {
        T total{};
        for (size_t i = 0; i < data.size(); i++) {
            total += data[i] * other.data[i];
        }
        return total;
    }
};

int main() {
    SimpleVector<int> v1(3), v2(3);
    v1[0] = 1; v1[1] = 4; v1[2] = 1;
    v2[0] = 1; v2[1] = 4; v2[2] = 9;
    std::cout << "int dot product = " << v1.dotProduct(v2) << '\n';

    SimpleVector<double> f1(3), f2(3);
    f1[0] = 1.5; f1[1] = 2.0; f1[2] = 1.0;
    f2[0] = 2.0; f2[1] = 4.0; f2[2] = 3.0;
    std::cout << "double dot product = " << f1.dotProduct(f2) << '\n';
    return 0;
}
