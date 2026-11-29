/*
 * 095 Operator Overloading Basics
 * --------------------------------
 * Goal: Teach custom classes to work with +, -, =, and prefix ++ operators.
 *
 * Key Concepts:
 * - Operator overloading gives operators like '+' meaningful behavior for custom types.
 * - operator+ takes the right-hand operand ('*this' is the left-hand operand).
 * - Returning '*this' from '=' and '++' supports chaining (ob1 = ob2 = ob3;).
 */

#include <iostream>

class Location {
    int longitude = 0;
    int latitude = 0;

public:
    Location() = default;
    Location(int lg, int lt) : longitude(lg), latitude(lt) {}

    void show() const {
        std::cout << '(' << longitude << ", " << latitude << ")\n";
    }

    Location operator+(const Location& rhs) const {
        return Location(longitude + rhs.longitude, latitude + rhs.latitude);
    }

    Location operator-(const Location& rhs) const {
        return Location(longitude - rhs.longitude, latitude - rhs.latitude);
    }

    Location& operator++() { // Prefix ++ob
        longitude++;
        latitude++;
        return *this;
    }
};

int main() {
    Location ob1(10, 20), ob2(5, 30);
    std::cout << "ob1: "; ob1.show();
    std::cout << "ob2: "; ob2.show();

    Location sum = ob1 + ob2;
    std::cout << "ob1 + ob2: "; sum.show();

    Location diff = ob1 - ob2;
    std::cout << "ob1 - ob2: "; diff.show();

    ++ob1;
    std::cout << "After ++ob1: "; ob1.show();
    return 0;
}
