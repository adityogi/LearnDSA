/*
 * 077 Array Of Objects
 * ---------------------
 * Goal: Store and iterate over multiple objects inside a std::vector or array.
 *
 * Key Concepts:
 * - Creating std::vector<Employee> team creates N distinct objects, each with its own fields.
 * - Each call to the constructor increments the shared static ID counter automatically.
 */

#include <iostream>
#include <vector>

class Employee {
    int id;
    static int nextId;

public:
    Employee() : id(++nextId) {}

    void showId() const {
        std::cout << "Employee ID = " << id << '\n';
    }
};

int Employee::nextId = 1000;

int main() {
    std::vector<Employee> team(4); // Creates 4 Employee objects (IDs 1001..1004)
    for (const Employee& emp : team) {
        emp.showId();
    }
    return 0;
}
