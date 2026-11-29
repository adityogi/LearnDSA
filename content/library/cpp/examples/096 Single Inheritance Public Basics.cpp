/*
 * 096 Single Inheritance Public Basics
 * -------------------------------------
 * Goal: Reuse fields and behavior from a base class inside a derived class.
 *
 * Key Concepts:
 * - Inheritance models an "is-a" relationship (Employee is a CompanyMember).
 * - Default visibility in 'class Derived : Base' is PRIVATE; write ': public Base'
 *   to keep public members public in Derived.
 * - Private members of Base are NEVER directly accessible inside Derived.
 */

#include <iostream>

class CompanyMember {
public:
    int id = 0;
    double salary = 34.0;

    CompanyMember() = default;
    explicit CompanyMember(int i) : id(i) {}
};

class Programmer : public CompanyMember {
    int languageCode = 9;

public:
    explicit Programmer(int i) : CompanyMember(i) {}

    void show() const {
        std::cout << "Programmer ID=" << id << ", salary=" << salary
                  << ", languageCode=" << languageCode << '\n';
    }
};

int main() {
    CompanyMember tcs(2), hcl(6);
    std::cout << "Company IDs: " << tcs.id << ", " << hcl.id << '\n';

    Programmer dev(42);
    dev.show();
    return 0;
}
