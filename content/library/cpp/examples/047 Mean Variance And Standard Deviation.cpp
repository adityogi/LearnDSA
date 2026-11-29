/*
 * 047 Mean Variance And Standard Deviation
 * -----------------------------------------
 * Goal: Compute statistical measures over a std::vector using helper functions.
 *
 * Key Concepts:
 * - Pass vectors as 'const std::vector<double>&' to avoid copying.
 * - Compute mean -> variance (average squared deviation) -> std::sqrt(variance).
 *
 * Sample Input:
 * 5
 * 2 4 4 4 6
 *
 * Expected Output:
 * Mean: 4, Variance: 1.6, StdDev: 1.26491
 */

#include <cmath>
#include <iostream>
#include <vector>

double computeMean(const std::vector<double>& values) {
    double sum = 0.0;
    for (double v : values) sum += v;
    return sum / static_cast<double>(values.size());
}

double computeVariance(const std::vector<double>& values) {
    double mean = computeMean(values);
    double sumSq = 0.0;
    for (double v : values) {
        double diff = v - mean;
        sumSq += diff * diff;
    }
    return sumSq / static_cast<double>(values.size());
}

int main() {
    int n = 0;
    std::cout << "Enter number of elements: ";
    if (!(std::cin >> n) || n <= 0) return 1;

    std::vector<double> values(n);
    std::cout << "Enter " << n << " numbers: ";
    for (double& x : values) {
        if (!(std::cin >> x)) return 1;
    }

    double mean = computeMean(values);
    double var = computeVariance(values);
    double stddev = std::sqrt(var);

    std::cout << "Mean: " << mean << '\n';
    std::cout << "Variance: " << var << '\n';
    std::cout << "Standard Deviation: " << stddev << '\n';
    return 0;
}
