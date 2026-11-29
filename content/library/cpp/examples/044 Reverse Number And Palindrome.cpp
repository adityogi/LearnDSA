/*
 * 044 Reverse Number And Palindrome
 * ----------------------------------
 * Goal: Extract digits with % 10 and / 10 to reverse an integer and test palindrome.
 *
 * Key Concepts:
 * - num % 10 gives the last digit; num /= 10 strips the last digit.
 * - Building rev = rev * 10 + digit shifts previous digits left one decimal place.
 *
 * Sample Input:
 * 1221
 *
 * Expected Output:
 * Reverse of 1221 is 1221
 * 1221 is a palindrome.
 */

#include <iostream>

int main() {
    long long num = 0;
    std::cout << "Enter a non-negative integer: ";
    if (!(std::cin >> num) || num < 0) {
        std::cerr << "Please enter a non-negative integer.\n";
        return 1;
    }

    long long temp = num;
    long long reversed = 0;

    while (temp > 0) {
        long long digit = temp % 10;
        reversed = reversed * 10 + digit;
        temp /= 10;
    }

    std::cout << "Reverse of " << num << " is " << reversed << '\n';
    std::cout << num << (reversed == num ? " is a palindrome.\n" : " is not a palindrome.\n");
    return 0;
}
