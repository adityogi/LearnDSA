/*
 * 142 Modern Random Number Generation
 * ------------------------------------
 * Goal: Generate uniform random integers using C++'s <random> library (Mersenne Twister).
 *
 * Key Concepts:
 * - Prefer std::mt19937 + std::uniform_int_distribution over old C rand() % N.
 * - std::random_device seeds the engine once; distributions map outputs to [min, max].
 */

#include <iostream>
#include <random>

int main() {
    std::random_device rd;
    std::mt19937 engine(rd()); // Seeded pseudo-random generator

    std::uniform_int_distribution<int> d100(1, 100);
    std::uniform_int_distribution<int> dice(1, 6);

    std::cout << "Random 1..100: " << d100(engine) << '\n';
    std::cout << "Three dice rolls: "
              << dice(engine) << ", "
              << dice(engine) << ", "
              << dice(engine) << '\n';
    return 0;
}
