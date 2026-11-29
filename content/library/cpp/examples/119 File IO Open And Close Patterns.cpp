/*
 * 119 File IO Open And Close Patterns
 * ------------------------------------
 * Goal: Open files using explicit .open() / .close() calls and append mode (std::ios::app).
 *
 * Key Concepts:
 * - Default std::ofstream truncates (overwrites) the file; std::ios::app appends to the end.
 * - Explicit .close() lets you reuse the same stream object for another file.
 */

#include <fstream>
#include <iostream>
#include <string>

int main() {
    const std::string path = "journal.txt";

    std::ofstream out;
    out.open(path); // Opens for fresh write
    out << "Entry 1: Learned file output.\n";
    out.close();

    out.open(path, std::ios::app); // Re-open in append mode
    out << "Entry 2: Appended another line.\n";
    out.close();

    std::ifstream in;
    in.open(path);
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << '\n';
    }
    in.close();
    return 0;
}
