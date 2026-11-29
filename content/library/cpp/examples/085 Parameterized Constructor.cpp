/*
 * 085 Parameterized Constructor
 * ------------------------------
 * Goal: Pass custom initial values into an object when constructing it.
 *
 * Key Concepts:
 * - A parameterized constructor lets each object start with its own dimensions/data.
 * - Both Wall wall1; (default) and Wall wall2(8.5, 6.3); (parameterized) can coexist.
 */

#include <iostream>

class Wall {
    double length;
    double height;

public:
    Wall() : length(5.5), height(1.0) {}

    Wall(double len, double hgt) : length(len), height(hgt) {}

    double calculateArea() const {
        return length * height;
    }
};

int main() {
    Wall wall1;
    Wall wall2(8.5, 6.3);

    std::cout << "Area of Wall 1 (default): " << wall1.calculateArea() << '\n';
    std::cout << "Area of Wall 2 (8.5 x 6.3): " << wall2.calculateArea() << '\n';
    return 0;
}
