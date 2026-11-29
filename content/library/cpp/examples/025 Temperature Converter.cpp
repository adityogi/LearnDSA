/*
 * 025 Temperature Converter
 * --------------------------
 * Goal: Convert between Fahrenheit and Celsius with clean floating-point math.
 *
 * Key Concepts:
 * - Use 5.0 / 9.0 (floating point), NOT 5 / 9 (integer division gives 0!).
 * - Validate user menu choice before proceeding to conversion.
 *
 * Sample Input:
 * 2
 * 100
 *
 * Expected Output:
 * 100 Celsius = 212 Fahrenheit
 */

#include <iostream>

int main() {
    int choice = 0;
    double temperature = 0.0;

    std::cout << "Temperature Converter\n"
              << "1. Fahrenheit to Celsius\n"
              << "2. Celsius to Fahrenheit\n"
              << "Choose an option (1 or 2): ";

    if (!(std::cin >> choice) || (choice != 1 && choice != 2)) {
        std::cerr << "Invalid choice.\n";
        return 1;
    }

    std::cout << "Enter the temperature: ";
    if (!(std::cin >> temperature)) {
        std::cerr << "Invalid temperature.\n";
        return 1;
    }

    if (choice == 1) {
        const double celsius = (temperature - 32.0) * 5.0 / 9.0;
        std::cout << temperature << " Fahrenheit = " << celsius << " Celsius\n";
    } else {
        const double fahrenheit = temperature * 9.0 / 5.0 + 32.0;
        std::cout << temperature << " Celsius = " << fahrenheit << " Fahrenheit\n";
    }

    return 0;
}
