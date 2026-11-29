/*
 * 082 Friend Function Swap Private Data
 * -------------------------------------
 * Goal: Swap private integer members between two separate classes via references.
 *
 * Key Concepts:
 * - Combining 'friend' with non-const references (First& x, Second& y) allows
 *   a helper function to swap hidden fields directly.
 */

#include <iostream>

class Second;

class First {
    int val = 0;
    friend void exchange(First& x, Second& y);

public:
    explicit First(int a) : val(a) {}
    void display() const { std::cout << "First: " << val << '\n'; }
};

class Second {
    int ans = 0;
    friend void exchange(First& x, Second& y);

public:
    explicit Second(int a) : ans(a) {}
    void display() const { std::cout << "Second: " << ans << '\n'; }
};

void exchange(First& x, Second& y) {
    int temp = x.val;
    x.val = y.ans;
    y.ans = temp;
}

int main() {
    First f(34);
    Second s(57);

    std::cout << "Before swap:\n";
    f.display(); s.display();

    exchange(f, s);

    std::cout << "After swap:\n";
    f.display(); s.display();
    return 0;
}
