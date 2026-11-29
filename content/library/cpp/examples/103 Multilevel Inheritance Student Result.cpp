/*
 * 103 Multilevel Inheritance Student Result
 * ------------------------------------------
 * Goal: Chain three classes together: Student -> Exam -> Result (multilevel inheritance).
 *
 * Key Concepts:
 * - Protected members (rollNum, maths, physics) propagate down the inheritance chain.
 */

#include <iostream>

class Student {
protected:
    int rollNum = 0;

public:
    void setRoll(int n) { rollNum = n; }
    void printRoll() const { std::cout << "Roll number: " << rollNum << '\n'; }
};

class Exam : public Student {
protected:
    double maths = 0.0;
    double physics = 0.0;

public:
    void setMarks(double m, double p) { maths = m; physics = p; }
    void printMarks() const {
        std::cout << "Maths: " << maths << ", Physics: " << physics << '\n';
    }
};

class Result : public Exam {
public:
    void display() const {
        printRoll();
        printMarks();
        std::cout << "Average percentage: " << ((maths + physics) / 2.0) << "%\n";
    }
};

int main() {
    Result student;
    student.setRoll(420);
    student.setMarks(94.0, 90.0);
    student.display();
    return 0;
}
