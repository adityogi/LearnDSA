/*
 * 072 Local Class Inside Function
 * --------------------------------
 * Goal: Define a class scoped locally inside a single function.
 *
 * Key Concepts:
 * - A class declared inside a function is visible ONLY inside that function.
 * - Useful occasionally for tiny internal helper types, though rare in modern C++.
 */

#include <iostream>

void runLocalExample() {
    class Box {
        int value = 0;
    public:
        void set(int n) { value = n; }
        int get() const { return value; }
    } box;

    box.set(10);
    std::cout << "Local class value: " << box.get() << '\n';
}

int main() {
    runLocalExample();
    // Box other; // Error: Box is not visible outside runLocalExample()
    return 0;
}
