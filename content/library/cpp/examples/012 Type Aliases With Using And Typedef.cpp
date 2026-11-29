/*
 * 012 Type Aliases With Using And Typedef
 * ----------------------------------------
 * Goal: Give long complex types short, readable names with 'using' and 'typedef'.
 *
 * Key Concepts:
 * - 'using Alias = Type;' is the modern C++11+ way to define a type alias.
 * - 'typedef Type Alias;' is the older C/C++ style you will see in legacy code.
 * - Aliases do NOT create a new type—they just provide a clearer nickname.
 *
 * Expected Output:
 * Student: Alice
 * Recorded subjects: 3
 * First subject: Math (90)
 */

#include <iostream>
#include <string>
#include <utility>
#include <vector>

// Older C-style typedef alias:
typedef std::vector<std::pair<std::string, int>> PairList;

// Modern C++ type alias (preferred because it reads left-to-right and works with templates):
using Text = std::string;

int main() {
    Text studentName = "Alice";
    PairList studentMarks = {{"Math", 90}, {"Science", 85}, {"CS", 95}};

    std::cout << "Student: " << studentName << '\n';
    std::cout << "Recorded subjects: " << studentMarks.size() << '\n';
    std::cout << "First subject: " << studentMarks[0].first
              << " (" << studentMarks[0].second << ")\n";

    return 0;
}
