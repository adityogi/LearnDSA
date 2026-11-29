/*
 * 102 Restoring Public Access With Using
 * ---------------------------------------
 * Goal: Selectively re-expose specific Base members under 'public:' when inheriting privately.
 *
 * Key Concepts:
 * - Modern C++ uses 'using Base::member;' inside 'public:' to lift public/protected
 *   base members back to public visibility.
 * - You can NEVER elevate a private member of Base (like i) to public.
 */

#include <iostream>

class Base {
    int i = 0; // Strictly private to Base

public:
    int j = 0, k = 0;
    void setI(int x) { i = x; }
    int getI() const { return i; }
};

class Derived : private Base {
public:
    using Base::j;    // Restore j as public (but leave k private)
    using Base::setI; // Restore setI as public
    using Base::getI; // Restore getI as public
    // using Base::i; // Illegal: i is private in Base

    int a = 0;
};

int main() {
    Derived ob;
    ob.j = 20;
    // ob.k = 30; // Illegal: k remains private in Derived
    ob.a = 40;
    ob.setI(10);

    std::cout << ob.getI() << ' ' << ob.j << ' ' << ob.a << '\n';
    return 0;
}
