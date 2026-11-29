/*
 * 001 Hello World
 * ----------------
 * Goal: Write and run your very first C++ program.
 *
 * Key Concepts:
 * - #include <iostream> loads console input/output tools like std::cout.
 * - int main() is the entry point where every standalone C++ program starts.
 * - std::cout << ... sends text to the terminal; "\n" starts a new line.
 * - Every statement ends with a semicolon (;).
 * - return 0; tells the operating system the program finished without errors.
 *
 * Expected Output:
 * Hello world!
 */

#include <iostream>

int main() {
    // Print a greeting to the screen. Text literals live inside double quotes.
    std::cout << "Hello world!\n";

    // Returning 0 signals successful completion.
    return 0;
}
