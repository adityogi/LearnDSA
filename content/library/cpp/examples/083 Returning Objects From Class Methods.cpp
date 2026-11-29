/*
 * 083 Returning Objects From Class Methods
 * -----------------------------------------
 * Goal: Construct and return an object from a factory/helper method.
 *
 * Key Concepts:
 * - Methods can construct a local object, populate it, and return it by value.
 * - Using std::string instead of fixed char[30] buffers prevents overflow bugs.
 */

#include <iostream>
#include <string>

class Student {
    int id = 0;
    int age = 0;
    std::string name;

    friend void display(const Student& s);

public:
    static Student create(int idVal, int ageVal, const std::string& nameVal) {
        Student obj;
        obj.id = idVal;
        obj.age = ageVal;
        obj.name = nameVal;
        return obj;
    }
};

void display(const Student& obj) {
    std::cout << "Name = " << obj.name
              << ", ID = " << obj.id
              << ", Age = " << obj.age << '\n';
}

int main() {
    Student s2 = Student::create(1005, 20, "James");
    display(s2);
    return 0;
}
