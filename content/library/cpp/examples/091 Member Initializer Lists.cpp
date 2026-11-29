/*
 * 091 Member Initializer Lists
 * -----------------------------
 * Goal: Initialize class fields cleanly with ': member(val)' and learn declaration order.
 *
 * Key Concepts:
 * - Initializer lists construct members directly instead of default-creating then assigning.
 * - Crucial Rule: Members ALWAYS initialize in the order they are DECLARED inside the class,
 *   NOT the order written in the initializer list!
 */

#include <iostream>

class Demo {
    int first;
    int second;

public:
    // Because 'first' is declared before 'second', 'first' initializes first,
    // so 'second(first + y)' safely uses the already-initialized 'first'.
    Demo(int x, int y) : first(x), second(first + y) {
        std::cout << "first = " << first << ", second = " << second << '\n';
    }
};

int main() {
    Demo d1(2, 3);
    Demo d2(10, 5);
    (void)d1;
    (void)d2;
    return 0;
}
