/*
 * 088 Dynamic Initialization Via Overloaded Constructors
 * -------------------------------------------------------
 * Goal: Select the matching constructor overload dynamically based on runtime input type.
 *
 * Key Concepts:
 * - Passing an int interest rate (e.g. 8 = 8%) calls BankDeposit(int, int, int).
 * - Passing a double rate (e.g. 0.08) calls BankDeposit(int, int, double).
 */

#include <iostream>

class BankDeposit {
    double principal = 0.0;
    int years = 0;
    double returnAmount = 0.0;

public:
    BankDeposit() = default;

    BankDeposit(double p, int y, int percentRate)
        : principal(p), years(y), returnAmount(p) {
        double rate = percentRate / 100.0;
        for (int i = 0; i < years; i++) {
            returnAmount *= (1.0 + rate);
        }
    }

    BankDeposit(double p, int y, double decimalRate)
        : principal(p), years(y), returnAmount(p) {
        for (int i = 0; i < years; i++) {
            returnAmount *= (1.0 + decimalRate);
        }
    }

    void show() const {
        std::cout << "Principal " << principal << " after " << years
                  << " years -> " << returnAmount << '\n';
    }
};

int main() {
    BankDeposit bd1(1000, 3, 0.05); // Calls double overload (5% as 0.05)
    BankDeposit bd2(1000, 3, 8);    // Calls int overload (8% as 8)

    bd1.show();
    bd2.show();
    return 0;
}
