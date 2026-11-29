/*
 * 059 Struct Pointers And Arrow Operator
 * ---------------------------------------
 * Goal: Access struct fields through a pointer using (*ptr).field and ptr->field.
 *
 * Key Concepts:
 * - For an object value s, use dot: s.field.
 * - For a pointer ptr, use arrow: ptr->field (shorthand for (*ptr).field).
 * - Parentheses in (*ptr).field are mandatory because '.' binds tighter than '*'.
 */

#include <iostream>

struct Pair {
    int number;
    char letter;
};

int main() {
    Pair item{10, 'K'};
    Pair* ptr = &item;

    std::cout << "Direct dot access: " << item.number << ", " << item.letter << '\n';
    std::cout << "Via (*ptr).field:  " << (*ptr).number << ", " << (*ptr).letter << '\n';
    std::cout << "Via ptr->field:    " << ptr->number << ", " << ptr->letter << '\n';
    return 0;
}
