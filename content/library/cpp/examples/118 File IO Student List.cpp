/*
 * 118 File IO Student List
 * -------------------------
 * Goal: Save a list of student names to a text file and read them back line by line.
 *
 * Key Concepts:
 * - Combine std::cin >> n with std::getline(std::cin >> std::ws, name) for multi-word names.
 * - Writing structured lines to disk preserves data after the program exits.
 *
 * Sample Input:
 * 2
 * Ada Lovelace
 * Alan Turing
 */

#include <fstream>
#include <iostream>
#include <string>

int main() {
    const std::string filename = "students.txt";
    int n = 0;
    std::cout << "Enter the number of students: ";
    if (!(std::cin >> n) || n < 0) return 1;

    {
        std::ofstream out(filename);
        if (!out) return 1;
        out << "STUDENT LIST\n";
        for (int i = 0; i < n; i++) {
            std::string name;
            std::cout << "Enter name for student " << (i + 1) << ": ";
            std::getline(std::cin >> std::ws, name);
            out << (i + 1) << ". " << name << '\n';
        }
    } // File automatically flushed & closed here

    std::ifstream in(filename);
    std::string line;
    std::cout << "\nSaved file contents:\n";
    while (std::getline(in, line)) {
        std::cout << line << '\n';
    }
    return 0;
}
