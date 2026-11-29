/*
 * 090 Destructors And Object Lifetime
 * ------------------------------------
 * Goal: Observe constructor and destructor timing across nested { } blocks.
 *
 * Key Concepts:
 * - A destructor (~ClassName) runs automatically when an object leaves scope.
 * - Objects inside a nested { } block are destroyed at its closing '}' in reverse
 *   order of construction (LIFO).
 */

#include <iostream>

class Student {
    static int liveStudents;

public:
    Student() {
        liveStudents++;
        std::cout << "Constructor called -> live students: " << liveStudents << '\n';
    }

    ~Student() {
        std::cout << "Destructor called  -> leaving student #" << liveStudents << '\n';
        liveStudents--;
    }
};

int Student::liveStudents = 0;

int main() {
    Student s1;
    {
        std::cout << "Entering inner block...\n";
        Student p, q;
        std::cout << "Leaving inner block...\n";
    } // p and q are destroyed right here!

    Student s2;
    return 0;
}
