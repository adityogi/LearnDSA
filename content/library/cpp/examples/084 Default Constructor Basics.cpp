/*
 * 084 Default Constructor Basics
 * -------------------------------
 * Goal: Automatically initialize objects when created using a default constructor.
 *
 * Key Concepts:
 * - A constructor has the EXACT same name as its class and NO return type.
 * - A default constructor takes zero arguments and runs automatically upon declaration.
 */

#include <iostream>

class Wall {
    double length;

public:
    Wall() : length(5.5) {
        std::cout << "Creating a wall with default length = " << length << '\n';
    }
};

int main() {
    Wall wall1;
    Wall wall2;
    (void)wall1;
    (void)wall2;
    return 0;
}
