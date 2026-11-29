/*
 * 074 Student Marks Class Practice
 * ---------------------------------
 * Goal: Model a Student record with encapsulation, input validation, and computation.
 *
 * Key Concepts:
 * - Keep fields private and expose clear read/calculate/display methods.
 * - Computing average of best two out of three marks = (sum - lowest) / 2.0.
 *
 * Sample Input:
 * 101
 * Ada Lovelace
 * 88 94 79
 */

#include <iostream>
#include <string>

class Student {
    int rollNumber{};
    std::string name;
    int marks[3]{};

public:
    bool read() {
        std::cout << "Roll number: ";
        if (!(std::cin >> rollNumber)) return false;
        std::cout << "Student name: ";
        std::getline(std::cin >> std::ws, name);
        std::cout << "Three marks (0-100): ";
        for (int& mark : marks) {
            if (!(std::cin >> mark) || mark < 0 || mark > 100) return false;
        }
        return true;
    }

    double averageBestTwo() const {
        int total = 0;
        int lowest = marks[0];
        for (int mark : marks) {
            total += mark;
            if (mark < lowest) lowest = mark;
        }
        return (total - lowest) / 2.0;
    }

    void display() const {
        std::cout << rollNumber << " - " << name
                  << ": best-two average = " << averageBestTwo() << '\n';
    }
};

int main() {
    Student s;
    if (!s.read()) {
        std::cerr << "Please enter valid roll number and marks (0-100).\n";
        return 1;
    }
    s.display();
    return 0;
}
