/*
 * 122 Multiple Catch Blocks
 * --------------------------
 * Goal: Handle different exception types differently using multiple catch blocks.
 *
 * Key Concepts:
 * - Match 'catch (int)' for thrown integers and 'catch (const char*)' for C-string messages.
 * - Only the first matching catch block executes.
 */

#include <iostream>

void testThrow(int code) {
    try {
        if (code != 0) throw code;
        throw "Value cannot be zero";
    } catch (int err) {
        std::cout << "Caught integer exception: " << err << '\n';
    } catch (const char* msg) {
        std::cout << "Caught message exception: " << msg << '\n';
    }
}

int main() {
    testThrow(1);
    testThrow(2);
    testThrow(0);
    return 0;
}
