/*
 * 108 Virtual Base Class Student Result
 * --------------------------------------
 * Goal: Solve the diamond problem cleanly using 'virtual public' inheritance.
 *
 * Key Concepts:
 * - When Test and Sports BOTH inherit 'virtual public Student', Result receives
 *   only ONE shared Student::rollNo—eliminating ambiguity completely!
 */

#include <iostream>

class Student {
protected:
    int rollNo = 0;

public:
    void setRollNo(int r) { rollNo = r; }
    void showRollNo() const { std::cout << "Roll number: " << rollNo << '\n'; }
};

class Test : virtual public Student {
protected:
    double maths = 0.0, physics = 0.0;

public:
    void setMarks(double m, double p) { maths = m; physics = p; }
    void showMarks() const {
        std::cout << "Maths: " << maths << ", Physics: " << physics << '\n';
    }
};

class Sports : virtual public Student {
protected:
    double score = 0.0;

public:
    void setScore(double s) { score = s; }
    void showScore() const { std::cout << "Sports score: " << score << '\n'; }
};

class Result : public Test, public Sports {
public:
    void display() const {
        showRollNo(); // Unambiguous thanks to virtual inheritance!
        showMarks();
        showScore();
        std::cout << "Total: " << (maths + physics + score) << '\n';
    }
};

int main() {
    Result student;
    student.setRollNo(42);
    student.setMarks(95.0, 92.0);
    student.setScore(88.0);
    student.display();
    return 0;
}
