/*
 * 092 Pointers To Objects And Arrow Operator
 * -------------------------------------------
 * Goal: Access objects via pointers using '->' and iterate a dynamic array cleanly.
 *
 * Key Concepts:
 * - ptr->method() is equivalent to (*ptr).method().
 * - Always advance pointer/index across an array and free 'new[]' with 'delete[]'.
 */

#include <iostream>

class Complex {
    int real = 0;
    int imag = 0;

public:
    void setData(int r, int i) { real = r; imag = i; }
    void getData() const {
        std::cout << real << " + " << imag << "i\n";
    }
};

int main() {
    Complex c1;
    c1.setData(2, 5);
    c1.getData();

    // Pointer to a single dynamically allocated object
    Complex* ptr = new Complex;
    ptr->setData(5, 1);
    std::cout << "Single pointer -> ";
    ptr->getData();
    delete ptr;

    // Dynamic array of 3 objects
    Complex* arr = new Complex[3];
    for (int i = 0; i < 3; i++) {
        arr[i].setData(i + 1, (i + 1) * 10);
    }
    std::cout << "Array of objects via pointer:\n";
    for (int i = 0; i < 3; i++) {
        std::cout << "  [" << i << "] ";
        (arr + i)->getData();
    }
    delete[] arr;
    return 0;
}
