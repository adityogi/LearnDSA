/*
 * 105 Hybrid Calculator Multiple Inheritance
 * -------------------------------------------
 * Goal: Combine a SimpleCalculator and ScientificCalculator into a HybridCalculator.
 *
 * Key Concepts:
 * - Real-world demonstration of multiple inheritance merging two capability sets.
 */

#include <cmath>
#include <iostream>

class SimpleCalculator {
protected:
    double a = 0.0, b = 0.0;

public:
    void setSimple(double x, double y) { a = x; b = y; }
    void showSimple() const {
        std::cout << "Add: " << (a + b) << ", Sub: " << (a - b)
                  << ", Mul: " << (a * b) << '\n';
        if (b != 0.0) std::cout << "Div: " << (a / b) << '\n';
    }
};

class ScientificCalculator {
protected:
    double x = 0.0, y = 0.0;

public:
    void setScientific(double p, double q) { x = p; y = q; }
    void showScientific() const {
        std::cout << "sqrt(" << x << ") = " << std::sqrt(x)
                  << ", pow(" << x << ", 2) = " << std::pow(x, 2) << '\n';
    }
};

class HybridCalculator : public SimpleCalculator, public ScientificCalculator {
public:
    void evaluate(double p, double q) {
        setSimple(p, q);
        showSimple();
        setScientific(p, q);
        showScientific();
    }
};

int main() {
    HybridCalculator calc;
    calc.evaluate(9.0, 4.0);
    return 0;
}
