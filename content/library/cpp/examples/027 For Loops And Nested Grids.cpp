/*
 * 027 For Loops And Nested Grids
 * -------------------------------
 * Goal: Master counting up, counting down, summing, and nested 2D for loops.
 *
 * Key Concepts:
 * - for (init; condition; update) keeps loop control in one clear place.
 * - Nested loops run the full inner loop once for every outer loop step.
 * - A 3 x 4 nested loop executes the inner body 3 * 4 = 12 times.
 *
 * Expected Output:
 * Counting 1..5, countdown 3..1 Go!, sum = 15, coordinates grid, 5x5 times table.
 */

#include <iostream>

int main() {
    std::cout << "1) Counting up from 1 to 5:\n";
    for (int number = 1; number <= 5; number++) {
        std::cout << number << ' ';
    }
    std::cout << "\n\n";

    std::cout << "2) Counting down:\n";
    for (int countdown = 3; countdown >= 1; countdown--) {
        std::cout << countdown << ' ';
    }
    std::cout << "Go!\n\n";

    std::cout << "3) Accumulating sum of 1..5:\n";
    int total = 0;
    for (int number = 1; number <= 5; number++) {
        total += number;
    }
    std::cout << "Total = " << total << "\n\n";

    std::cout << "4) 3x4 grid using nested loops:\n";
    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= 4; col++) {
            std::cout << '(' << row << ',' << col << ") ";
        }
        std::cout << '\n';
    }
    std::cout << '\n';

    std::cout << "5) 5x5 multiplication table:\n";
    for (int row = 1; row <= 5; row++) {
        for (int col = 1; col <= 5; col++) {
            std::cout << (row * col) << '\t';
        }
        std::cout << '\n';
    }

    return 0;
}
