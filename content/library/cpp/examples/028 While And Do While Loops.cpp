/*
 * 028 While And Do While Loops
 * -----------------------------
 * Goal: Learn while and do-while loops, sentinels, and condition-driven repetition.
 *
 * Key Concepts:
 * - while (condition) checks BEFORE running: if false initially, runs 0 times.
 * - do { ... } while (condition); checks AFTER running: always runs at least once.
 * - Sentinel loops stop when a special marker value (like 0) is encountered.
 *
 * Expected Output:
 * Demonstrates 6 clear while and do-while loop patterns automatically.
 */

#include <iostream>

int main() {
    // 1. Basic while count up
    std::cout << "1) While counting 1..5: ";
    int number = 1;
    while (number <= 5) {
        std::cout << number << ' ';
        number++;
    }
    std::cout << '\n';

    // 2. False condition initially runs 0 times
    int temperature = 20;
    while (temperature < 0) {
        std::cout << "This never prints.\n";
    }
    std::cout << "2) False initial while condition ran 0 times.\n";

    // 3. Running total with while
    int next = 1, total = 0;
    while (next <= 4) {
        total += next;
        next++;
    }
    std::cout << "3) Sum 1..4 = " << total << '\n';

    // 4. Nested while grid
    std::cout << "4) Nested 2x3 while grid:\n";
    int row = 1;
    while (row <= 2) {
        int col = 1;
        while (col <= 3) {
            std::cout << '(' << row << ',' << col << ") ";
            col++;
        }
        std::cout << '\n';
        row++;
    }

    // 5. Sentinel-controlled loop (0 means stop)
    int inputs[] = {7, 3, 0};
    int pos = 0, sentinelSum = 0;
    while (inputs[pos] != 0) {
        sentinelSum += inputs[pos];
        pos++;
    }
    std::cout << "5) Sentinel sum before 0: " << sentinelSum << '\n';

    // 6. do-while executes at least once before testing condition
    std::cout << "6) do-while attempts: ";
    int attempt = 1;
    do {
        std::cout << attempt << ' ';
        attempt++;
    } while (attempt <= 3);
    std::cout << '\n';

    return 0;
}
