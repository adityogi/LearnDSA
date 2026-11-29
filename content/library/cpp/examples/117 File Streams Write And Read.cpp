/*
 * 117 File Streams Write And Read
 * ------------------------------
 * Goal: Write text to a file using std::ofstream and read it back using std::ifstream.
 *
 * Key Concepts:
 * - <fstream> provides std::ofstream (output to file) and std::ifstream (input from file).
 * - Always close (or let RAII scope end) the output stream BEFORE opening the file to read.
 * - Prefer 'while (std::getline(in, line))' instead of 'while (!in.eof())'.
 */

#include <fstream>
#include <iostream>
#include <string>

int main() {
    const std::string filename = "demo_notes.txt";

    // Scope block ensures 'out' flushes and closes automatically at '}'.
    {
        std::ofstream out(filename);
        if (!out) {
            std::cerr << "Could not open file for writing.\n";
            return 1;
        }
        out << "Hello from C++ file streams!\n";
        out << "Line two of the saved file.\n";
    }

    std::ifstream in(filename);
    if (!in) {
        std::cerr << "Could not open file for reading.\n";
        return 1;
    }

    std::cout << "Contents read back from " << filename << ":\n";
    std::string line;
    while (std::getline(in, line)) {
        std::cout << "  " << line << '\n';
    }
    return 0;
}
