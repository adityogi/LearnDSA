/*
 * 008 Reading Full Lines With Getline
 * ------------------------------------
 * Goal: Read text containing spaces using std::getline, including after numbers.
 *
 * Key Concepts:
 * - std::cin >> word stops at the first space, so it only reads one word.
 * - std::getline(std::cin, line) reads the entire line including spaces.
 * - Pitfall: std::cin >> age leaves the Enter key ('\n') in the buffer!
 *   Using std::getline(std::cin >> std::ws, name) skips leftover whitespace first.
 *
 * Sample Input:
 * Ada Lovelace
 * 25
 * Grace Hopper
 *
 * Expected Output:
 * Hello Ada Lovelace
 * Age recorded: 25
 * Next learner: Grace Hopper
 */

#include <iostream>
#include <string>

int main() {
    std::string fullName;
    int age = 0;

    // Example 1: Reading a full line first works directly with std::getline.
    std::cout << "What is your full name? ";
    std::getline(std::cin, fullName);

    // Example 2: Reading a number leaves a trailing newline in the input stream.
    std::cout << "What is your age? ";
    if (!(std::cin >> age)) {
        std::cerr << "Invalid age.\n";
        return 1;
    }

    std::cout << "Hello " << fullName << '\n';
    std::cout << "Age recorded: " << age << '\n';

    // Example 3: Reading another full line AFTER a number.
    // std::ws discards the leftover newline so getline waits for actual text.
    std::string nextLearner;
    std::cout << "Enter another full name: ";
    std::getline(std::cin >> std::ws, nextLearner);
    std::cout << "Next learner: " << nextLearner << '\n';

    return 0;
}
