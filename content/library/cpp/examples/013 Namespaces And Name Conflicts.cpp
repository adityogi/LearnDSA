/*
 * 013 Namespaces And Name Conflicts
 * ----------------------------------
 * Goal: Organize code and avoid name collisions using namespaces.
 *
 * Key Concepts:
 * - A namespace groups names so two libraries can both define 'value' safely.
 * - Use namespace::name (scope resolution) to pick which one you mean.
 * - Prefer explicit std::cout or targeted 'using std::cout;' over 'using namespace std;'
 *   in larger projects to prevent subtle name clashes.
 *
 * Expected Output:
 * first::value = 10
 * second::value = 20
 * Using std::string cleanly: Alice
 */

#include <iostream>
#include <string>

namespace first {
    int value = 10;
}

namespace second {
    int value = 20;
}

int main() {
    // Qualifying with :: keeps identical names completely separate.
    std::cout << "first::value = " << first::value << '\n';
    std::cout << "second::value = " << second::value << '\n';

    // Targeted 'using' declarations bring in only the specific names you want.
    using std::cout;
    using std::string;

    string name = "Alice";
    cout << "Using std::string cleanly: " << name << '\n';

    return 0;
}
