/*
 * 104 Multiple Inheritance Basics
 * --------------------------------
 * Goal: Combine features from two independent base classes into one derived class.
 *
 * Key Concepts:
 * - Syntax: class Derived : public Base1, public Base2 { ... };
 * - Derived inherits protected/public members from BOTH Base1 and Base2.
 */

#include <iostream>

class Base1 {
protected:
    int base1Val = 0;

public:
    void setBase1(int a) { base1Val = a; }
    void showX() const { std::cout << "Base1 value: " << base1Val << '\n'; }
};

class Base2 {
protected:
    int base2Val = 0;

public:
    void setBase2(int a) { base2Val = a; }
    void showY() const { std::cout << "Base2 value: " << base2Val << '\n'; }
};

class Derived : public Base1, public Base2 {
public:
    void showSum() const {
        showX();
        showY();
        std::cout << "Sum: " << (base1Val + base2Val) << '\n';
    }
};

int main() {
    Derived obj;
    obj.setBase1(5);
    obj.setBase2(8);
    obj.showSum();
    return 0;
}
