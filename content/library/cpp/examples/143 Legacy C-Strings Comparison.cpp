/*
 * 143 Legacy C-Strings Comparison
 * --------------------------------
 * Goal: Recognize fixed-size char arrays and <cstring> functions when reading older C/C++ code.
 *
 * Key Concepts:
 * - Fixed char buffers require manual bounds checking (e.g. std::strlen, strncpy).
 * - In modern C++, always prefer std::string unless interfacing with a C library API.
 */

#include <cstring>
#include <iostream>

void printMonths(const char months[3][4]) {
    for (int i = 0; i < 3; i++) {
        std::cout << "  Month[" << i << "] = " << months[i] << '\n';
    }
}

int main() {
    char greeting[20] = "Hello world";
    char months[3][4] = {"Jan", "Feb", "Mar"};

    const char* customLabel = "May";
    if (std::strlen(customLabel) <= 3) {
        std::strcpy(months[0], customLabel);
    }

    std::cout << greeting << "! First entry updated:\n";
    printMonths(months);
    return 0;
}
