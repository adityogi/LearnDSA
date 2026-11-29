/*
 * 043 Check Prime Number
 * -----------------------
 * Goal: Determine whether an integer is prime in O(sqrt(n)) time.
 *
 * Key Concepts:
 * - Numbers <= 1 are neither prime nor composite.
 * - Any composite number n has a divisor <= sqrt(n), so loop i * i <= n.
 *
 * Sample Input:
 * 29
 *
 * Expected Output:
 * 29 is prime.
 */

#include <iostream>

int main() {
    long long n = 0;
    std::cout << "Enter a whole number: ";
    if (!(std::cin >> n)) return 1;

    if (n <= 1) {
        std::cout << n << " is neither prime nor composite.\n";
        return 0;
    }

    bool isPrime = true;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            isPrime = false;
            break;
        }
    }

    std::cout << n << (isPrime ? " is prime.\n" : " is composite.\n");
    return 0;
}
