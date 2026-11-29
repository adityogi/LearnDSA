/*
 * 075 Static Class Data Members
 * ------------------------------
 * Goal: Share a single counter across ALL objects of a class using 'static'.
 *
 * Key Concepts:
 * - Regular members belong to each individual object.
 * - A 'static' data member has ONE shared copy for the entire class.
 * - Static methods can only touch static data and can be called via Class::method().
 */

#include <iostream>

class Employee {
    int id;
    static int count; // Shared across ALL Employee instances

public:
    explicit Employee(int empId) : id(empId) {
        count++;
    }

    void show() const {
        std::cout << "Employee ID: " << id << " (total created: " << count << ")\n";
    }

    static int getCount() {
        return count;
    }
};

// Static data member definition outside the class (starts at 0).
int Employee::count = 0;

int main() {
    Employee first(101);
    first.show();
    std::cout << "Static count via class: " << Employee::getCount() << '\n';

    Employee second(102);
    second.show();
    first.show(); // Notice 'first' also sees total created == 2!
    return 0;
}
