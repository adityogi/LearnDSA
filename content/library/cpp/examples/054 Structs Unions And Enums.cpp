/*
 * 054 Structs Unions And Enums
 * -----------------------------
 * Goal: Bundle related fields in a struct, share storage in a union, and name states with enum.
 *
 * Key Concepts:
 * - struct: stores ALL its members side-by-side (sizeof >= sum of member sizes).
 * - union: shares ONE memory block among members—only ONE member is active at a time!
 * - enum class: defines named integral constants safely without polluting outer scope.
 */

#include <iostream>

struct Employee {
    int id;
    char grade;
    double salary;
};

union Money {
    int rice;
    char car;
    float pounds;
};

enum class Meal { Breakfast, Lunch, Dinner };

int main() {
    Employee dev{1, 'A', 120000.0};
    std::cout << "Employee #" << dev.id << " grade=" << dev.grade
              << " salary=" << dev.salary << '\n';

    Money m{};
    m.rice = 34; // Only 'rice' is currently active in the union
    std::cout << "Union rice value: " << m.rice << '\n';

    Meal meal = Meal::Lunch;
    std::cout << "Meal enum index: " << static_cast<int>(meal) << '\n';

    std::cout << "sizeof(Employee) = " << sizeof(Employee)
              << " bytes, sizeof(Money) = " << sizeof(Money) << " bytes\n";
    return 0;
}
