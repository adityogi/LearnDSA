/*
 * 041 Hypotenuse Calculator
 * --------------------------
 * Goal: Apply std::sqrt from <cmath> to compute the hypotenuse of a right triangle.
 *
 * Sample Input:
 * 3 4
 *
 * Expected Output:
 * Hypotenuse: 5
 */

#include <cmath>
#include <iostream>

int main() {
    double base = 0.0, height = 0.0;
    std::cout << "Enter base and height of the right triangle: ";
    if (!(std::cin >> base >> height) || base < 0 || height < 0) {
        std::cerr << "Please enter two non-negative numbers.\n";
        return 1;
    }

    double hypotenuse = std::sqrt(base * base + height * height);
    std::cout << "Hypotenuse: " << hypotenuse << '\n';
    return 0;
}
