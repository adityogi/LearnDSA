/*
 * 099 Protected Access Specifier
 * -------------------------------
 * Goal: Share fields with derived classes while still hiding them from outside callers.
 *
 * Key Concepts:
 * - 'protected:' behaves like private to main(), but like public to derived classes.
 */

#include <iostream>

class Base {
protected:
    int i = 0, j = 0; // Hidden from main(), accessible in Derived

public:
    void set(int a, int b) { i = a; j = b; }
    void show() const { std::cout << "i=" << i << ", j=" << j << '\n'; }
};

class Derived : public Base {
    int k = 0;

public:
    void computeProduct() { k = i * j; } // Directly reads protected i and j
    void showProduct() const { std::cout << "k = i * j = " << k << '\n'; }
};

int main() {
    Derived ob;
    ob.set(2, 3);
    ob.show();
    ob.computeProduct();
    ob.showProduct();
    return 0;
}
