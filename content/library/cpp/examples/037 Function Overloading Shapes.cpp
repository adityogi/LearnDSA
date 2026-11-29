/*
 * 037 Function Overloading Shapes
 * --------------------------------
 * Goal: Overload functions both by parameter TYPE and by parameter COUNT.
 *
 * Key Concepts:
 * - Overloads must differ in parameter types or number of parameters.
 * - Changing ONLY the return type does NOT create a valid overload.
 */

#include <iostream>
#include <string>

void showInfo(int value) {
    std::cout << "Integer overload: " << value << '\n';
}

void showInfo(double value) {
    std::cout << "Decimal overload: " << value << '\n';
}

void showInfo(const std::string& value) {
    std::cout << "Text overload: " << value << '\n';
}

double area(double radius) {
    constexpr double pi = 3.141592653589793;
    return pi * radius * radius;
}

double area(double width, double height) {
    return width * height;
}

int main() {
    showInfo(12);
    showInfo(3.14);
    showInfo(std::string("Hello from an overloaded function."));

    std::cout << "Circle area (r = 2): " << area(2.0) << '\n';
    std::cout << "Rectangle area (3 x 4): " << area(3.0, 4.0) << '\n';
    return 0;
}
