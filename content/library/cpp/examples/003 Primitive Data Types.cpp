/*
 * 003 Primitive Data Types
 * -------------------------
 * Goal: Meet C++'s core built-in types and std::string for text.
 *
 * Key Concepts:
 * - int: whole numbers (e.g., 21, -5). Assigning a decimal to int truncates it.
 * - double: numbers with decimal points (e.g., 10.99).
 * - char: a single character wrapped in single quotes ('A').
 * - bool: true or false (prints as 1/0 unless std::boolalpha is used).
 * - std::string: sequence of characters from <string>.
 *
 * Expected Output:
 * Age: 21
 * Price: 10.99
 * Grade: A
 * Passed: true
 * Name: Alice
 */

#include <iostream>
#include <string>

int main() {
    int age = 21;               // Whole number
    double price = 10.99;       // Floating-point decimal number
    char grade = 'A';           // Single character (use single quotes)
    bool pass = true;           // Boolean truth value (true or false)
    std::string name = "Alice"; // Text string (use double quotes)

    std::cout << "Age: " << age << '\n';
    std::cout << "Price: " << price << '\n';
    std::cout << "Grade: " << grade << '\n';

    // std::boolalpha prints "true"/"false" instead of 1/0.
    std::cout << "Passed: " << std::boolalpha << pass << '\n';
    std::cout << "Name: " << name << '\n';

    return 0;
}
