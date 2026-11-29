/*
 * 032 Function Basics And Prototypes
 * -----------------------------------
 * Goal: Break a program into named, reusable functions using prototypes, parameters,
 *       return values, pass-by-value, and pass-by-reference.
 *
 * Key Concepts:
 * - A prototype before main() lets you place function definitions after main().
 * - Pass-by-value copies the input; pass-by-reference (int&) edits the original.
 * - const std::string& passes text efficiently without making a copy.
 */

#include <iostream>
#include <string>

void sayHello();
void printMessage(const std::string& message);
int square(int number);
double average(double first, double second);
void addBonusByValue(int score, int bonus);
void addBonusByReference(int& score, int bonus);

int main() {
    sayHello();
    printMessage("Functions keep programs modular and easy to test.");

    int n = 6;
    std::cout << n << " squared = " << square(n) << '\n';
    std::cout << "Average of 8 and 12 = " << average(8.0, 12.0) << '\n';

    int score = 70;
    addBonusByValue(score, 5);     // Does NOT change caller's score
    std::cout << "After pass-by-value: " << score << '\n';

    addBonusByReference(score, 5); // Updates caller's score directly
    std::cout << "After pass-by-reference: " << score << '\n';

    return 0;
}

void sayHello() {
    std::cout << "Hello from sayHello()!\n";
}

void printMessage(const std::string& message) {
    std::cout << message << '\n';
}

int square(int number) {
    return number * number;
}

double average(double first, double second) {
    return (first + second) / 2.0;
}

void addBonusByValue(int score, int bonus) {
    score += bonus;
    std::cout << "Inside addBonusByValue, copy = " << score << '\n';
}

void addBonusByReference(int& score, int bonus) {
    score += bonus;
}
