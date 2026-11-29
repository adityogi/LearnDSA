/*
 * 016 Assignment And Comma Expressions
 * -------------------------------------
 * Goal: See how assignment returns a value and how the comma operator works.
 *
 * Key Concepts:
 * - An assignment (x = 40) stores 40 in x AND evaluates to 40 as an expression.
 * - The comma operator (expr1, expr2) evaluates left-to-right and returns expr2.
 * - Precedence trap: '=' binds tighter than ',', so c = a, b sets c = a!
 *   Wrap in parentheses c = (a, b, d) if you want the rightmost value.
 *
 * Expected Output:
 * x != 15 -> 0, x = 40 -> 40, x < 50 -> 1
 * Comma with parens c = (a, b, d): 30
 * Comma without parens c = a, b: 10
 */

#include <iostream>

int main() {
    int x = 15;
    // Evaluate expressions sequentially on separate statements (safe and clear).
    bool notFifteen = (x != 15);
    int assigned = (x = 40);
    bool underFifty = (x < 50);
    std::cout << "x != 15 -> " << notFifteen
              << ", x = 40 -> " << assigned
              << ", x < 50 -> " << underFifty << '\n';

    int a = 10, b = 20, d = 30;
    // Evaluates left-to-right (updating a and b), then yields rightmost value (30).
    int c = (a += 1, b += 2, d);
    std::cout << "Comma with parens c = (a += 1, b += 2, d): c=" << c
              << ", a=" << a << ", b=" << b << '\n';

    // Without parentheses, '=' runs BEFORE ',': c is assigned 'a' (11), then 'b' is evaluated.
    c = a, (void)b;
    std::cout << "Comma without parens c = a, b: " << c << '\n';

    return 0;
}
